# Vercel configuration prepared

17 December 2026. Owner explicitly authorized adding the supplied public configuration values and adapting the existing Vercel project. Owner requested skipping Preview. No deployment or URL sharing has been performed.

Project: colab-day-2 (`prj_ZEpEY5nWakHkZ2lbn3X0w949rEBK`), team `andersonhma7-7197`.

## Applied configuration

- Added SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY as Config/plain variables for Production only. Both are public configuration supplied by the owner. Verified their names, types and Production target without retrieving other secrets.
- Existing COLAB_SESSION_SECRET is untouched.
- Framework: none; root: supplied app bundle root; output directory: public; no install/build commands required for the prepared static pages and Node API.
- Node runtime selected: 24.x; function region: sin1, near the Supabase project. Directory listing/public source listing and production feedback disabled.
- Web Analytics remains disabled.

Project update API returned success. A fresh get-project request confirmed Node 24 and the same previous READY deployment ID (`dpl_B9fZg4DUycGHPseWzRiRokBjBNYn`). The connector's compact project summary omits root/output/build/region fields, so those accepted settings are not independently read back here. Confirm their effective values in the next deployment's build output.

## Deployment boundary

The source bundle will contain only api/colab.js, lib/deck.js, the generated lib/CoLab_Day2_Deck.html, public/index.html, public/facilitator.html, and vercel.json. No sources, backups, tests, SQL, credentials or unused workbook adapter need upload. The generated deck hash remains 57F4C246D7083BCAF9808E300B158AD191E69A0927F003F2361377586AF69817; the 17 local tests previously passed and no application code changed in this configuration step.

The project still has its existing Vercel authentication protection (`all_except_custom_domains`). Learners must be able to reach the workshop sign-in without requiring a Vercel account. Adjusting production access appropriately is part of the next explicit release approval; no protection was weakened in this step.

Owner now requests a direct Production deployment, overriding the original preview requirement. Before release, obtain explicit approval to replace the current production deployment with this six-file bundle, make the production workshop entry pages accessible to learners, and share the resulting learner/facilitator links in this chat. Authenticated workshop dry-run checks remain unperformed and will need the owner to enter the workshop code themselves. No commit or push is authorized.
