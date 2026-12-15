(() => {
  const {drafts, learner} = window.colabBootstrap;
  const storageKey = 'colab-demo:' + learner;
  const snapshots = new WeakMap();
  const pending = new Map();
  const indicators = new Set();
  let timer;
  let saving = false;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    for (const book of ['opening', 'mission']) {
      for (const [field, answer] of Object.entries(saved[book] || {})) {
        if (field === 'updated' || Object.hasOwn(drafts[book], field)) continue;
        drafts[book][field] = answer;
        pending.set(book + ':' + field, {workbook: book, field, answer});
      }
    }
    if (pending.size) window.addEventListener('load', flush, {once: true});
  } catch {}

  function workbook(key) {
    return key.endsWith('opening-card') ? 'opening' : 'mission';
  }

  window.colabRead = (frame, key) => {
    const draft = structuredClone(drafts[workbook(key)]);
    draft.nm ||= learner;
    snapshots.set(frame, structuredClone(draft));
    if (pending.size || saving) indicators.add(frame);
    return draft;
  };

  window.colabWrite = (frame, key, snapshot) => {
    const book = workbook(key);
    const before = snapshots.get(frame) || {};
    for (const [field, answer] of Object.entries(snapshot)) {
      if (field === 'updated' || JSON.stringify(before[field]) === JSON.stringify(answer)) continue;
      drafts[book][field] = answer;
      pending.set(book + ':' + field, {workbook: book, field, answer});
    }
    drafts[book].updated = snapshot.updated;
    snapshots.set(frame, structuredClone(snapshot));
    indicators.add(frame);
    clearTimeout(timer);
    timer = setTimeout(flush, 450);
  };

  function status(message, retry) {
    for (const frame of indicators) {
      for (const id of ['wSt', 'kSt', 'lgSt']) {
        const element = frame.document.getElementById(id);
        if (!element) continue;
        element.setAttribute('role', 'status');
        element.textContent = message;
        if (retry) {
          const button = frame.document.createElement('button');
          button.textContent = 'Retry';
          button.onclick = flush;
          element.append(' ', button);
        }
      }
    }
  }

  async function flush() {
    if (saving) return;
    if (!pending.size) {
      status('Saved to Supabase');
      indicators.clear();
      return;
    }
    saving = true;
    const batch = Array.from(pending.entries()).slice(0, 100);
    for (const [field] of batch) pending.delete(field);
    try {
      const response = await fetch('/api/colab?action=answers', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({learner, answers: batch.map(([, value]) => value)})
      });
      if (!response.ok) throw new Error(response.status === 401 ? 'Session expired' : 'Save failed');
    } catch (error) {
      for (const [key, value] of batch) {
        if (!pending.has(key)) pending.set(key, value);
      }
      status(error.message === 'Session expired' ? 'Session expired. Keep this tab open and sign in again in another tab.' : 'Save failed.', true);
      return;
    } finally {
      saving = false;
    }
    if (pending.size) return flush();
    try { localStorage.removeItem(storageKey); } catch {}
    status('Saved to Supabase');
    indicators.clear();
  }

  window.addEventListener('beforeunload', (event) => {
    if (!saving && !pending.size) return;
    event.preventDefault();
    event.returnValue = true;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && pending.size) flush();
  });
})();



