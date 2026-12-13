# Project TODO & Resume Benchmarks

## 1. Quick Cleanup & Deploy Checklist
- [x] Run `cd Backend` -> `npm install` -> `npm test` (6/6 tests pass in `tests/errorHandler.test.js`, `tests/chat.test.js`, and `tests/ai.test.js`)
- [ ] Set `FRONTEND_URL` & `GEMINI_API_KEY` in Kubernetes Backend env before redeploy (strict CORS in `Backend/index.js`)
- [ ] Rebuild Docker images, redeploy on Kubernetes, and smoke-test Demo Login + ChatBot live
- [ ] Move `<ChatBot />` inside `<RouterProvider>` layout in `Frontend/src/App.jsx` (SPA navigation instead of reload)
- [ ] Split routes with `React.lazy` + `Suspense` in `Frontend/src/App.jsx`
- [x] Build Phase 2A AI Resume PDF Parser for `EditProfileModal.jsx` (`POST /api/resume/parse-resume`) — pending `Frontend` `npm install && npm run build` & live browser test
- [ ] Add AI Resume PDF Parser auto-fill to `Frontend/src/components/authentication/Register.jsx` (public rate-limited endpoint `/api/resume/parse-public` extracting `fullname`, `email`, `phoneNumber`, `bio`, `skills` + save `bio`/`skills` in `Backend/controllers/auth.controller.js`)

---

## 2. How to Benchmark (Real Numbers for Resume)

### A. Frontend Bundle Size & Load Speed
- **Baseline (measured):** `npm run build` in `Frontend` -> `727.30 kB` (`230.25 kB` gzip) in `2.57s`.
- **How to measure:** Add `React.lazy` route splitting -> re-run `npm run build` -> note new main chunk KB.
- **Metric formula:** `((727.30 - newKB) / 727.30) * 100` = **X% initial bundle reduction**.

### B. Lighthouse Web Performance (Live K8s URL)
- **How to measure:** Open live site in Chrome Incognito -> `DevTools (F12)` -> `Lighthouse` tab -> Analyze page load (Desktop & Mobile).
- **Numbers to record:** Performance score (`/100`), Best Practices (`/100`), FCP (`s`), LCP (`s`).

### C. MongoDB `.select().lean()` Query Optimization
- **How to measure:** Run a one-off Node timing script comparing `Job.find()` vs `Job.find().select(...).limit(30).lean()` using `performance.now()` and `Buffer.byteLength(JSON.stringify(data))`.
- **Numbers to record:** Query latency (`ms` before vs after) and JSON payload size sent to Gemini (`KB` before vs after).

### D. API Latency & Rate Limiter Proof
- **How to measure (with Backend running):**
  - Latency/Throughput: `npx autocannon -c 20 -d 10 http://localhost:5011/api/job/get` -> record **Avg / p95 latency (ms)** & **Req/sec**.
  - Security check: Hit `/api/users/login` 11 times & `/api/chat` 21 times -> confirm **HTTP `429`** blocks burst abuse.

### E. Automated Test Suite (`node --test`)
- **How to measure:** Run `npm test` inside `Backend`.
- **Numbers to record:** Passing test count & total duration (`ms`).

---

## 3. Ready-to-Use Resume Bullet Templates
> Replace `[X]` only with numbers you actually measured above.

- **AI Assistant:** Built a Gemini-powered job assistant (`@google/genai`) with schema-validated JSON, 6-turn memory, and `.select().lean()` live DB filtering that cut prompt payload size by `[X]%` and prevented hallucinated job IDs.
- **Backend Hardening:** Secured Express 5 APIs with `helmet`, strict CORS, `express-rate-limit` (10 auth req/hr, 20 AI req/15m), `503` auto-retry, and centralized error handling; verified `[X]` automated `node:test` cases in `[Y]ms` and `[Z]` req/sec under load.
- **Frontend & K8s:** Reduced initial Vite JS bundle by `[X]%` (`727 kB` -> `[Y] kB`) via `React.lazy`, achieved `[Z]/100` Lighthouse Performance, and deployed containerized MERN stack on Kubernetes with 1-click demo access.
