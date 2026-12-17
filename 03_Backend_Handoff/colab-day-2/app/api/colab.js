const renderDeck = require('../lib/deck');
const routes = new Map([
  ['login', 'POST'], ['deck', 'GET'], ['join', 'POST'], ['status', 'GET'], ['sync', 'POST'],
  ['facil/login', 'POST'], ['facil/roster', 'GET'], ['facil/learner', 'GET'], ['facil/sticker', 'POST']
]);
const learnerCookie = 'colab_trial_learner';

async function call(action, token, data) {
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const base = process.env.SUPABASE_URL;
  if (!key || !base) throw Error('Database configuration missing');
  const url = new URL(base);
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash || url.pathname !== '/') throw Error('Invalid database URL');
  const endpoint = url.origin + '/rest/v1/rpc/colab_trial_call';
  const result = await fetch(endpoint, {
    method: 'POST',
    headers: {apikey: key, 'Content-Type': 'application/json'},
    body: JSON.stringify({p_action: action, p_token: token, p_data: data}),
    signal: AbortSignal.timeout(8000)
  });
  if (!result.ok) throw Error('Database unavailable');
  return result.json();
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const action = req.query.action;
  if (routes.get(action) !== req.method) return res.status(404).json({error:'unknown_route'});
  const facilitator = action.startsWith('facil/');
  const credentials = facilitator
    ? /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || '')
    : /(?:^|;\s*)colab_trial_learner=([a-f0-9]{64})(?:;|$)/.exec(req.headers.cookie || '');
  try {
    let data = {};
    if (req.method === 'POST') {
      if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).json({error:'bad_content_type'});
      try { data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body; }
      catch { return res.status(400).json({error:'bad_json'}); }
      if (!data || Array.isArray(data) || typeof data !== 'object') return res.status(400).json({error:'bad_body'});
      if (Buffer.byteLength(JSON.stringify(data)) > 270000) return res.status(413).json({error:'too_large'});
      if (action === 'login' || action === 'facil/login') data = {
        id: String(data.id ?? data.learner ?? '').trim().toLowerCase(),
        code: typeof data.code === 'string' ? data.code : null
      };
    } else {
      data = {id:typeof req.query.id === 'string' ? req.query.id : undefined,
        since:typeof req.query.since === 'string' ? req.query.since : undefined};
    }
    const result = await call(action, credentials?.[1] || null, data);
    if (action === 'login' && result.status === 200) {
      res.setHeader('Set-Cookie', learnerCookie+'='+result.body.token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=43200');
      return res.status(204).end();
    }
    if (action === 'deck') {
      if (result.status === 401) return res.redirect(303, '/');
      if (result.status === 200) {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Content-Security-Policy', "frame-ancestors 'none'");
        return res.send(renderDeck(result.body));
      }
    }
    if (result.status === 304) return res.status(304).end();
    return res.status(result.status).json(result.body);
  } catch {
    return res.status(503).json({error:'service_unavailable'});
  }
};
