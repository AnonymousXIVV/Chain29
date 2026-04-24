# Objective
Rewrite Admin and User UIs as two fully isolated apps with no shared class names, selectors, or style declarations. Preserve all current features and the current visual look. Delete the old code at the end.

# Architecture
- `src/data/` — neutral shared mock data (mockData.js, addressData.js)
- `src/admin-app/` — fully isolated admin app
  - All CSS class names start with `aax-`
  - Single `styles/admin.css`, every selector under `.aax-app`
- `src/user-app/` — fully isolated user app
  - All CSS class names start with `uux-`
  - All CSS scoped under `.uux-app`
- `src/App.js` — top-level router, lazy loads both apps
- Delete: `src/admin/`, `src/user/`, `src/api.js`, `src/index.css` legacy bits

# Tasks
### T001 — Foundation: neutral data layer + new app skeletons
- Create `src/data/mockData.js` (replaces `src/api.js`)
- Create `src/admin-app/` skeleton (AdminApp.jsx, router, empty styles)
- Create `src/user-app/` skeleton (UserApp.jsx, router, empty styles)
- Update `src/App.js` to lazy-load both, keep old paths working temporarily

### T002 — Admin app rebuild
- Rebuild routing and shell with `aax-*` namespace
- Rebuild SuperAdmin, OfficeManager, TeamLeader, Agent panels
- Rebuild login screens
- Rebuild settings, dashboard, transactions, balances, KYC, recycle bin
- Single admin.css file with all `aax-*` styles

### T003 — User UI rebuild
- Rebuild routing and shell with `uux-*` namespace
- Rebuild landing, login, dashboard, sidebar/header
- Rebuild pages: Cards, CryptoAssets, Trades, Withdrawals, Transactions, Settings, Notifications, Profile, Support, KnowledgeBase
- Single user.css file with all `uux-*` styles

### T004 — Cutover and cleanup
- Switch `src/App.js` fully to new apps
- Delete `src/admin/`, `src/user/`, `src/api.js`
- Verify build and runtime
