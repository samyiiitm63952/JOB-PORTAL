# AI Implementation Roadmap — Intern & Job Portal

This roadmap outlines practical, high-impact AI features built on top of the existing MERN architecture (`@google/genai` + `gemini-3.5-flash-lite`, Mongoose models, Multer `memoryStorage`, and React/Redux frontend).

---

## Feature Catalog

| # | Feature | Target User | Where It Lives | Core Value |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **ChatBot 2.0 (Memory + Clickable Job Cards)** | Candidate / Guest | `chat.controller.js`, `ChatBot.jsx` | Multi-turn memory, personalized skill/application context, structured clickable job links (`/Details/:id`) |
| 2 | **AI Resume Parser & Auto-Profile Fill** | Candidate | `EditProfileModal.jsx`, `user.controller.js` | Extracts skills & bio directly from uploaded PDF buffer (`Multer memoryStorage`) via Gemini multimodal PDF input |
| 3 | **AI Job Match Score & Interview Prep** | Candidate | `Details.jsx`, `ai.controller.js` | Compares user skills against job `requirements` (`0-100` match score, missing skills, 5 tailored prep questions) |
| 4 | **AI Job Description & Skills Generator** | Recruiter | `PostJob.jsx`, `ai.controller.js` | Auto-generates `description` & comma-separated `requirements` from job title, experience, and job type |
| 5 | **AI Applicant Fit Ranking** | Recruiter | `ApplicantsTable.jsx`, `ai.controller.js` | Scores & summarizes how well each applicant matches the job requirements to speed up shortlisting |
| 6 | **AI Experience TL;DR & Tag Suggester** | Community | `Community.jsx`, `CommunityPosts.jsx` | Summarizes long OA/interview posts into structured rounds & auto-suggests `#tags` while composing |

---

## Architecture & Engineering Principles

1. **Centralized Gemini Client (`Backend/utils/gemini.js`):**
   - Single `GoogleGenAI` instance reading `process.env.GEMINI_API_KEY`.
   - Shared helper for structured JSON responses (`responseMimeType: "application/json"` + `responseSchema`) so frontend UI never breaks on unformatted markdown text.
2. **Privacy & Security First:**
   - Never send `password`, `email`, `phoneNumber`, or private tokens into Gemini prompts.
   - Protect Recruiter/Candidate AI endpoints with `isAuthenticated` (and verify role/ownership for recruiter-only actions).
   - Cap prompt inputs (`slice(0, maxChars)`) and add rate limiting on AI routes to protect free-tier quota.
3. **Quota & Latency Optimization:**
   - Cache deterministic AI outputs in MongoDB where appropriate (e.g., store `resumeText` / `aiSummary` on `User` or `Application` rather than re-parsing PDFs on every request).
   - Keep `.select()` + `.lean()` projections tight when feeding DB data as context.

---

## Phased Implementation Roadmap

### Phase 0: Shared AI Utility & Rate-Limit Foundation
**Goal:** Avoid duplicating Gemini SDK setup and error handling across controllers.

- **Create `Backend/utils/gemini.js`:**
  - Export `DEFAULT_MODEL = "gemini-3.5-flash-lite"`.
  - Export `generateText({ prompt, systemInstruction, contents })`.
  - Export `generateStructuredJSON({ prompt, systemInstruction, contents, schema })` with safe `JSON.parse` fallback and `429` quota error handling.
- **Refactor `Backend/controllers/chat.controller.js`:**
  - Replace inline `new GoogleGenAI(...)` with the shared `Backend/utils/gemini.js` helper.
- **Add Basic Rate Limiter (Optional but Recommended):**
  - Install `express-rate-limit` in `Backend/` and apply a window limit (e.g. 20 requests / 15 min per IP) on `/api/chat` and `/api/ai/*`.

**Verification:**
- Existing `POST /api/chat` continues returning `200 OK` via Postman.

---

### Phase 1: Upgrade Existing `ChatBot` → ChatBot 2.0
**Goal:** Turn the single-turn chatbot into a conversational assistant that links directly to live jobs.

- **Backend (`Backend/controllers/chat.controller.js`):**
  1. Accept `{ message, history = [] }` from `req.body` (last 6–8 turns mapped to Gemini `user` / `model` roles).
  2. Decode `req.cookies?.token` optionally (non-blocking) to include `user.fullname`, `user.role`, `user.profile.skills`, and recent `Application` statuses (`pending`/`accepted`/`rejected`) for logged-in users.
  3. Include job `_id`s in the live `Job` context and request structured JSON `{ reply: string, recommendedJobIds: string[] }`.
  4. Validate `recommendedJobIds` against the fetched DB map (`new Map`) so hallucinated IDs are dropped, and return `recommendedJobs`.
- **Frontend (`Frontend/src/components/components_lite/ChatBot.jsx` & `Frontend/src/App.jsx`):**
  1. Move `<ChatBot />` inside a `<RootLayout />` (`<Outlet />` + `<ChatBot />`) in `App.jsx` so `useNavigate()` works inside the chatbot.
  2. Send `history` with each message.
  3. Add starter prompt chips (*"Remote jobs"*, *"Jobs matching my skills"*, *"How to upload resume?"*) and a Reset button.
  4. Render clickable job cards under bot replies navigating to `/Details/:id`.

**Verification:**
- Ask follow-up questions (*"Filter those to Bangalore"*) to confirm multi-turn context works.
- Click a recommended job card in chat and verify SPA navigation to `/Details/:id`.

---

### Phase 2: Candidate AI Suite (Resume Parsing + Job Fit + Interview Prep)
**Goal:** Save candidates manual typing and help them evaluate & prepare before applying.

#### 2A. AI Resume Parser (`POST /api/ai/parse-resume`)
- **Backend:**
  - Create `Backend/routes/ai.route.js` and mount `app.use("/api/ai", aiRoute)` in `Backend/index.js`.
  - Use existing `singleUpload` (`Multer memoryStorage`) middleware so PDF never touches disk.
  - Convert `req.file.buffer` to base64 and pass to Gemini as `inlineData` (`mimeType: "application/pdf"`).
  - Request JSON schema: `{ skills: string[], bio: string, experienceYears: number, summary: string }`.
- **Frontend (`Frontend/src/components/components_lite/EditProfileModal.jsx`):**
  - Add an **"Auto-Fill Skills & Bio from Resume"** button next to the file input that calls `/api/ai/parse-resume` and populates `input.skills` and `input.bio` before saving.

#### 2B. AI Job Match Score & Prep Questions (`POST /api/ai/job-match/:jobId`)
- **Backend (`Backend/controllers/ai.controller.js`):**
  - Protected by `isAuthenticated`.
  - Fetch `Job.findById(jobId)` and `User.findById(req.id).select("profile.skills profile.bio")`.
  - Request JSON schema: `{ matchScore: number, matchedSkills: string[], missingSkills: string[], tip: string, interviewQuestions: string[] }`.
- **Frontend (`Frontend/src/components/components_lite/Details.jsx`):**
  - Add an **"Analyze My Fit (AI)"** panel showing a progress bar (`matchScore%`), green/red skill pills (`matchedSkills` / `missingSkills`), application tip, and collapsible 5 practice questions.

**Verification:**
- Upload a PDF resume in Profile modal and confirm skills/bio auto-populate cleanly.
- Open `/Details/:id` as a Student and verify match score + missing skills render accurately.

---

### Phase 3: Recruiter AI Suite (JD Generator + Applicant Ranking)
**Goal:** Help recruiters post better jobs faster and shortlist applicants efficiently.

- **Security Prerequisite:**
  - Add a lightweight `isRecruiter` middleware checking `req.role === "Recruiter"` (or DB user role) on recruiter AI routes.

#### 3A. AI JD & Requirements Generator (`POST /api/ai/generate-jd`)
- **Backend:**
  - Input: `{ title, companyName, location, experience, jobType }`.
  - Output JSON schema: `{ description: string, requirements: string }` (comma-separated requirements matching `postJob` controller format).
- **Frontend (`Frontend/src/components/admincomponents/PostJob.jsx`):**
  - Add a **"Generate with AI"** button once `title` is entered to pre-fill `description` and `requirements`.

#### 3B. AI Applicant Shortlist Ranking (`GET /api/ai/rank-applicants/:jobId`)
- **Backend:**
  - Verify `job.created_by.toString() === req.id`.
  - Compare `job.requirements` & `job.experience` against each applicant's `profile.skills` and `profile.bio`.
  - Return JSON array `{ applicationId, score, verdict, reason }[]`.
- **Frontend (`Frontend/src/components/admincomponents/ApplicantsTable.jsx`):**
  - Add an **"AI Shortlist Insights"** button that fetches rankings and displays a fit badge (`85% • Strong Fit`) next to each applicant row.

**Verification:**
- Generate a JD in `/admin/jobs/create` and post the job.
- Open `/admin/jobs/:id/applicants` as the owning recruiter and confirm rankings appear (and non-owners receive `403`).

---

### Phase 4: Community AI Enhancements (TL;DR & Auto-Tags)
**Goal:** Improve readability on long placement experience posts.

- **Backend (`Backend/controllers/ai.controller.js`):**
  - `POST /api/ai/summarize-post/:postId` → Summarizes `post.content` into `{ roundsSummary: string, keyQuestions: string[], prepTips: string[] }`.
  - `POST /api/ai/suggest-tags` → Suggests 3–5 concise tags from draft `{ title, content }`.
- **Frontend (`Community.jsx`, `CommunityPosts.jsx`):**
  - Add **"Suggest Tags"** inside the `Share Experience` modal.
  - Add **"AI Key Takeaways"** toggle on `PostCard` for posts longer than 300 characters (cache the summary in component state per post ID).

---

## Endpoint Summary (`Frontend/src/utils/data.js`)

Add one constant when starting Phase 2:
```js
export const AI_API_ENDPOINT = `${BACKEND_URL}/api/ai`;
```

| Method | Endpoint | Auth | Phase |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/chat` | Public (optional user context) | Phase 1 |
| `POST` | `/api/ai/parse-resume` | `isAuthenticated` | Phase 2 |
| `POST` | `/api/ai/job-match/:jobId` | `isAuthenticated` | Phase 2 |
| `POST` | `/api/ai/generate-jd` | `isAuthenticated` + Recruiter | Phase 3 |
| `GET` | `/api/ai/rank-applicants/:jobId` | `isAuthenticated` + Job Owner | Phase 3 |
| `POST` | `/api/ai/summarize-post/:postId` | Public | Phase 4 |
| `POST` | `/api/ai/suggest-tags` | `isAuthenticated` | Phase 4 |
