<div align="center">

<br />

<!-- Brand Mark -->
<img src="Frontend/public/favicon.svg" alt="Intern Portal Emblem" width="56" height="56" />

# Intern Portal — AI-Powered MERN Job Portal

**A production-hardened MERN hiring and career discovery platform featuring a Gemini AI Job Assistant, AI Resume PDF Auto-Fill, OTP-verified onboarding, Community interview experiences, and Docker/Kubernetes deployment.**

<p>
  <a href="https://job-portal-pi-ebon.vercel.app/"><strong>Live Demo (Vercel + Render)</strong></a> •
  <a href="#system-architecture">Architecture</a> •
  <a href="#kubernetes--docker-deployment">Kubernetes &amp; Docker</a> •
  <a href="#api-overview">API Reference</a> •
  <a href="#local-installation--setup">Quick Start</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=0B0F19" alt="React 19" />
  <img src="https://img.shields.io/badge/Express-5.2-111827?style=for-the-badge&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Gemini_AI-Structured_JSON-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini AI" />
  <img src="https://img.shields.io/badge/Docker-Multi--Container-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/Kubernetes-NGINX_Ingress-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white" alt="Kubernetes" />
</p>

</div>

---

## Live Deployment

- **Frontend (Vercel):** [https://job-portal-pi-ebon.vercel.app/](https://job-portal-pi-ebon.vercel.app/)
- **Backend API (Render):** `https://placement-portal-wdo3.onrender.com`
- **Quick Evaluation:** Supports **1-Click Demo Login** on the login page so recruiters and reviewers can explore Student and Recruiter workflows immediately without OTP signup. *(Note: Render free tier may take ~40–50s to wake on the first cold request.)*

---

## Overview

**Intern Portal** is a full-stack talent acquisition platform built around two role-adaptive experiences — **Candidates (`Student`)** and **Hiring Teams (`Recruiter`)**. Beyond standard job-board CRUD, it integrates **Google Gemini AI (`@google/genai`)** for schema-validated job recommendations and resume PDF parsing, **Brevo HTTPS API + Nodemailer** for reliable OTP delivery, **hardened Express 5 middleware**, and **containerized Kubernetes orchestration with NGINX Ingress**.

---

## Problem Statement & Engineering Solutions

<table>
  <thead>
    <tr>
      <th width="45%">Problem</th>
      <th width="55%">Engineered Solution</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>SMTP ports blocked in free cloud hosts</strong> cause Nodemailer OTP timeouts (<code>ETIMEDOUT</code>).</td>
      <td><strong>Brevo HTTPS Email API + Nodemailer fallback</strong> (<code>Backend/utils/nodemailer.js</code>) sends 6-digit OTPs (10-minute MongoDB TTL) reliably over port <code>443</code>.</td>
    </tr>
    <tr>
      <td><strong>LLM chatbots hallucinate job IDs</strong> or return unparseable text.</td>
      <td><strong>Schema-validated Gemini JSON (<code>ChatBot 2.0</code>)</strong> grounds recommendations against live MongoDB jobs fetched via <code>.select().lean()</code>, enforces <code>recommendedJobIds</code> filtering, and retries transient <code>503</code> errors.</td>
    </tr>
    <tr>
      <td><strong>Manual profile entry</strong> creates friction for candidates uploading resumes.</td>
      <td><strong>AI Resume PDF Parser</strong> (<code>POST /api/resume/parse-resume</code>) validates PDFs (&le; 5 MB) in memory and extracts structured <code>bio</code> + <code>skills[]</code> directly into <code>EditProfileModal.jsx</code>.</td>
    </tr>
    <tr>
      <td><strong>Cross-origin deployment &amp; API abuse</strong> break auth cookies and expose AI quotas.</td>
      <td><strong>Hardened Express 5 pipeline</strong> with <code>helmet()</code>, strict <code>allowedOrigins</code> CORS, tiered rate limiters (10 auth req/hr, 20 AI req/15m), cross-site <code>httpOnly</code> cookies (<code>sameSite: 'none', secure: true</code>), and centralized error handling.</td>
    </tr>
    <tr>
      <td><strong>Environment drift &amp; CORS issues</strong> across local vs. cluster deployments.</td>
      <td><strong>Kubernetes + NGINX Ingress</strong> routes <code>/</code> to <code>service-frontend</code> and <code>/api</code> to <code>service-backend</code> on a single origin with <code>ConfigMap</code>/<code>Secret</code> separation.</td>
    </tr>
  </tbody>
</table>

---

## Core Features

<table>
  <thead>
    <tr>
      <th width="50%">Candidate Experience (<code>Student</code>)</th>
      <th width="50%">Hiring Workspace (<code>Recruiter</code>)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <ul>
          <li><strong>OTP-Verified Onboarding &amp; 1-Click Demo:</strong> 6-digit email OTP verification (Brevo HTTPS / Nodemailer) plus instant demo login.</li>
          <li><strong>AI Career Assistant (ChatBot 2.0):</strong> Context-aware multi-turn memory (last 6 turns), personalized using logged-in user skills, returning clickable job cards.</li>
          <li><strong>AI Resume PDF Auto-Fill:</strong> Upload a PDF resume (&le; 5 MB) in <code>EditProfileModal</code> to auto-populate bio &amp; technical skills via Gemini.</li>
          <li><strong>Smart Job Discovery &amp; Bookmarks:</strong> Multi-facet filtering (Location, Industry, Experience, Salary) + keyword search + saved jobs.</li>
          <li><strong>Application Tracker:</strong> One-click job applications with duplicate protection and live status tracking (<code>pending</code>, <code>accepted</code>, <code>rejected</code>).</li>
          <li><strong>Community &amp; Reviews:</strong> Share interview experiences, toggle Helpful votes, delete own posts, and submit platform reviews.</li>
        </ul>
      </td>
      <td>
        <ul>
          <li><strong>Company Management:</strong> Register organizations and manage company profiles, websites, locations, and Cloudinary logos.</li>
          <li><strong>Job Publishing:</strong> Create structured job postings with requirements, salary, experience level, job type, and headcount.</li>
          <li><strong>Recruiter Job Dashboard:</strong> View and manage all listings created under the authenticated recruiter account.</li>
          <li><strong>Applicant Pipeline Review:</strong> Inspect candidate profiles, skills, and Cloudinary-hosted resume links per job.</li>
          <li><strong>Status Decisioning:</strong> Transition applicant statuses between <code>pending</code>, <code>accepted</code>, and <code>rejected</code>.</li>
          <li><strong>Role-Adaptive Theme:</strong> Dedicated recruiter routes (<code>/admin/companies</code>, <code>/admin/jobs</code>) with Ember (<code>#FA4F09</code>) visual accents.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

---

## Technology Stack

| Layer | Technologies | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React `19.2`, Vite `8.2`, React Router `7`, Tailwind CSS `v4`, shadcn/ui, Lucide | Component UI, role-adaptive theming, client routing |
| **State & HTTP** | Redux Toolkit, Redux Persist, Axios (`withCredentials: true`) | Persistent global state (`auth`, `job`, `company`, `application`) |
| **Backend** | Node.js (ESM), Express `5.2`, `helmet`, `cors`, `express-rate-limit` | Hardened REST API, centralized 404/error handling, rate limiting |
| **AI Layer** | `@google/genai` (`gemini-3.5-flash-lite`) | Structured JSON ChatBot 2.0 & PDF Resume Parser with `503` retry |
| **Database & Storage** | MongoDB, Mongoose `9.9`, Cloudinary, Multer (`memoryStorage`) | Document modeling, TTL OTPs, stateless media/resume pipeline |
| **Email & Testing** | Brevo HTTPS API, Nodemailer, `node:test` (`npm test`) | Reliable OTP delivery and automated controller/middleware unit tests |
| **Containers & K8s** | Docker, Docker Compose, Kubernetes (`k8s/`), NGINX Ingress | Multi-container local setup & cluster orchestration |

---

## System Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend — React 19 + Vite 8"]
        UI["Student / Recruiter Views<br/>ChatBot 2.0 • Community • AI Resume Fill"]
        Store["Redux Toolkit + redux-persist"]
        HTTP["Axios (withCredentials: true)"]
        UI <--> Store
        UI --> HTTP
    end

    subgraph Server["Backend — Express 5 API (:5011)"]
        MW["helmet • strict CORS • cookie-parser<br/>rateLimiter (Auth & AI) • authenticateToken<br/>multer (memoryStorage) • errorHandler"]
        Routes["/api/users • /api/company • /api/job<br/>/api/application • /api/chat • /api/resume<br/>/api/community • /api/review"]
        HTTP -->|HTTPS / REST| MW --> Routes
    end

    subgraph External["Persistence & Cloud APIs"]
        Mongo[("MongoDB Atlas<br/>Users, Companies, Jobs,<br/>Applications, Posts, Reviews, OTPs")]
        Gemini["Google Gemini AI<br/>(@google/genai Structured JSON)"]
        Cloud["Cloudinary<br/>Resumes (raw) & Avatars/Logos"]
        Mail["Brevo HTTPS API<br/>(+ Nodemailer Fallback)"]
    end

    Routes <-->|Mongoose 9| Mongo
    Routes <-->|ChatBot & PDF Parse| Gemini
    Routes -->|Stream Upload| Cloud
    Routes -->|6-Digit OTP| Mail
```

---

## Kubernetes & Docker Deployment

The repository includes container definitions (`Backend/Dockerfile`, `Frontend/Dockerfile`, `docker-compose.yml`) and Kubernetes manifests under [`k8s/`](k8s/):

```mermaid
flowchart TB
    User["Browser (http://localhost)"] --> Tunnel["minikube tunnel"]
    Tunnel --> Ingress["NGINX Ingress (k8s/ingress.yaml)"]
    Ingress -->|"Path: /"| FE_SVC["Service: service-frontend (ClusterIP :5173)"]
    Ingress -->|"Path: /api"| BE_SVC["Service: service-backend (ClusterIP :5011)"]

    FE_SVC --> FE_POD["Deployment: portal-frontend<br/>VITE_BACKEND_URL='' (same-origin /api)"]
    BE_SVC --> BE_POD["Deployment: portal-backend<br/>envFrom: ConfigMap + Secret"]

    CM["ConfigMap: backend-config"] -.-> BE_POD
    SEC["Secret: backend-secret"] -.-> BE_POD
    BE_POD --> Ext["MongoDB Atlas • Gemini AI • Cloudinary • Brevo"]
```

### Kubernetes Manifests (`k8s/`)

| File | Kind | Purpose |
| :--- | :--- | :--- |
| [`k8s/backend-configmap.yaml`](k8s/backend-configmap.yaml) | `ConfigMap` | Non-secret Backend config (`PORT`, `FRONTEND_URL`) |
| `k8s/backend-secret.yaml` *(gitignored)* | `Secret` | Sensitive credentials (`MONGODB_URI`, `JWT_SECRET`, `GEMINI_API_KEY`, Cloudinary, Email/Brevo) |
| [`k8s/backend-deployment.yaml`](k8s/backend-deployment.yaml) | `Deployment` + `ClusterIP Service` | Runs `samy4iiitm/deploy-portal:b01` on port `5011` with `envFrom` |
| [`k8s/frontend-deployment.yaml`](k8s/frontend-deployment.yaml) | `Deployment` + `ClusterIP Service` | Runs `samy4iiitm/deploy-portal:f02` on port `5173` with `VITE_BACKEND_URL=""` |
| [`k8s/ingress.yaml`](k8s/ingress.yaml) | `Ingress` (`nginx`) | Path-based routing: `/api` &rarr; `service-backend:5011`, `/` &rarr; `service-frontend:5173` |

### Run on Minikube

```powershell
# 1. Enable NGINX Ingress in Minikube
minikube addons enable ingress

# 2. Create k8s/backend-secret.yaml locally (ignored by .gitignore) with your secrets, then apply:
kubectl apply -f k8s/

# 3. Verify pods & ingress
kubectl get all
kubectl get ingress

# 4. Expose Ingress locally (run in Administrator PowerShell) and open http://localhost
minikube tunnel
```

### Run with Docker Compose

```bash
docker compose up --build
```

---

## API Overview

Base URL (local development): `http://localhost:5011`

### Auth & User Profile (`/api/users`)

| Method | Endpoint | Auth | Rate Limit / Upload | Description |
| :--- | :--- | :---: | :---: | :--- |
| `POST` | `/api/users/send-otp` | — | `authRateLimiter` | Generates 6-digit OTP (10m TTL) and emails via Brevo/Nodemailer |
| `POST` | `/api/users/register` | — | `authRateLimiter`, `file` | Verifies OTP, uploads optional avatar, hashes password, creates user |
| `POST` | `/api/users/login` | — | `authRateLimiter` | Authenticates credentials + role; sets `httpOnly` `token` cookie |
| `GET` | `/api/users/logout` | — | — | Clears the `token` cookie |
| `POST` | `/api/users/profile/update` | JWT | `file` (optional) | Updates profile fields, skills, and uploads PDF resume (`raw`) |
| `POST` | `/api/users/profile/photo` | JWT | `file` (required) | Uploads and updates user profile photo (`image`) |
| `POST` | `/api/users/bookmark/:id` | JWT | — | Toggles a job ID in the user's `bookmarks` array |
| `GET` | `/api/users/bookmarks` | JWT | — | Returns populated bookmarked jobs |

### AI Endpoints (`/api/chat`, `/api/resume`)

| Method | Endpoint | Auth | Rate Limit / Upload | Description |
| :--- | :--- | :---: | :---: | :--- |
| `POST` | `/api/chat` | Optional JWT | `aiRateLimiter` (20/15m) | Multi-turn Gemini ChatBot 2.0 returning `{ reply, recommendedJobs }` filtered against live DB jobs |
| `POST` | `/api/resume/parse-resume` | JWT | `aiRateLimiter`, `file` (PDF &le; 5 MB) | Extracts structured `{ bio, skills }` from uploaded PDF buffer via Gemini |

### Companies, Jobs & Applications (`/api/company`, `/api/job`, `/api/application`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/company/register` | JWT | Registers a new company |
| `GET` | `/api/company/get` | JWT | Lists all companies belonging to the recruiter |
| `GET` | `/api/company/get/:id` | JWT | Retrieves a single company by ID |
| `PUT` | `/api/company/update/:id` | JWT | Updates company metadata and optional Cloudinary logo |
| `POST` | `/api/job/post` | JWT | Creates a job listing (prevents duplicate title per company) |
| `GET` | `/api/job/get` | — | Searches jobs across title, description, requirements, location, type (`?keyword=`) |
| `GET` | `/api/job/get/:id` | — | Retrieves a single job with populated applications |
| `GET` | `/api/job/getadminjobs` | JWT | Lists jobs created by the authenticated recruiter |
| `GET` | `/api/application/apply/:id` | JWT | Submits an application (blocks duplicates) |
| `GET` | `/api/application/get` | JWT | Lists all jobs applied to by the student |
| `GET` | `/api/application/:id/applicants` | JWT | Lists applicants for a job posting |
| `POST` | `/api/application/status/:id/update` | JWT | Updates application status (`pending`, `accepted`, `rejected`) |

### Community & Reviews (`/api/community`, `/api/review`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/community/getAllposts` | — | Fetches community interview/experience posts |
| `POST` | `/api/community/createPost` | JWT | Publishes a community post |
| `PUT` | `/api/community/togglelike/:id` | JWT | Toggles Helpful vote and returns updated `likedby` array |
| `DELETE` | `/api/community/deletepost/:id` | JWT | Deletes a post (enforces `post.author === req.id` ownership) |
| `GET` | `/api/review/getAllReviews` | — | Fetches platform reviews |
| `POST` | `/api/review/postreview` | JWT | Submits a platform review |

---

## Security & Testing

### Implemented Safeguards
- **HTTP & CORS Hardening:** `helmet()` security headers, `1mb` JSON/urlencoded body limits, and strict `allowedOrigins` CORS (`FRONTEND_URL`, `http://localhost:5173`, `http://localhost:5174`).
- **Rate Limiting (`Backend/middleware/rateLimiter.js`):** `authRateLimiter` (10 req/hr on `/send-otp`, `/register`, `/login`) and `aiRateLimiter` (20 req/15m on `/api/chat` and `/api/resume/parse-resume`).
- **Centralized Error Handling (`Backend/middleware/errorHandler.js`):** JSON `notFoundHandler` (404) and Express 5 `errorHandler` mapping `CastError` (400), duplicate key `11000` (409), JWT errors (401), and safe fallback `500`.
- **Auth & File Safety:** `bcryptjs` password hashing, `httpOnly` JWT cookies (`sameSite: 'none', secure: true` for HTTPS cross-site production), MongoDB TTL-indexed OTPs, and `multer.memoryStorage()` (no local disk writes).

### Automated Backend Tests

```bash
cd Backend
npm test
```

Runs Node's built-in test runner (`node --test`) across:
- `Backend/tests/ai.test.js` — Resume PDF parser validation & Gemini response handling
- `Backend/tests/chat.test.js` — ChatBot input validation & error paths
- `Backend/tests/errorHandler.test.js` — `404` handler, `CastError`, duplicate key `11000`, and expired JWT mapping (**6/6 passing**)

---

## Project Folder Structure

```text
JOB PORTAL/
├── Backend/
│   ├── controllers/               # auth, user, company, job, application, chat, ai, community, review
│   ├── middleware/
│   │   ├── errorHandler.js        # Central 404 & Express 5 error handler
│   │   ├── isAuthenticated.js     # JWT cookie verification middleware
│   │   ├── multer.js              # In-memory single-file upload ("file" field)
│   │   └── rateLimiter.js         # authRateLimiter & aiRateLimiter
│   ├── models/                    # Mongoose schemas (User, Company, Job, Application, Otp, CommunityPost, Review)
│   ├── routes/                    # Express 5 route definitions
│   ├── tests/                     # node --test unit tests (ai, chat, errorHandler)
│   ├── utils/
│   │   ├── cloudinary.js          # Cloudinary v2 SDK config
│   │   ├── datauri.js             # Buffer-to-DataURI converter
│   │   ├── db.js                  # MongoDB connection helper
│   │   ├── gemini.js              # @google/genai singleton, structured JSON & 503 retry helper
│   │   └── nodemailer.js          # Brevo HTTPS API + Nodemailer fallback OTP mailer
│   ├── Dockerfile
│   ├── index.js
│   └── package.json
│
├── Frontend/
│   ├── public/favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── admincomponents/   # Recruiter dashboard (Companies, PostJob, Applicants)
│   │   │   ├── authentication/    # Login, Register, OtpModal
│   │   │   ├── components_lite/   # Home, Jobs, Details, Profile, EditProfileModal, ChatBot, Community
│   │   │   └── ui/                # Reusable shadcn/ui & Base UI primitives
│   │   ├── hooks/                 # Custom data-fetching hooks
│   │   ├── redux/                 # Store + slices (auth, job, company, application)
│   │   ├── utils/data.js          # Environment-driven API endpoint constants
│   │   └── App.jsx                # Routes & role-adaptive theme effects
│   ├── Dockerfile
│   ├── vite.config.js
│   └── package.json
│
├── k8s/                           # Kubernetes manifests (ConfigMap, Deployments, ClusterIP Services, NGINX Ingress)
├── docker-compose.yml
└── .gitignore
```

---

## Local Installation & Setup

### Prerequisites
- **Node.js** (v20+ / v24+ recommended for ESM, Express 5, and `node --test`)
- **MongoDB** (Atlas URI or local instance)
- **Cloudinary Account** (resumes, avatars, company logos)
- **Google Gemini API Key** (`GEMINI_API_KEY`)
- **Brevo API Key** (`BREVO_EMAIL_OTP`, recommended for cloud deploys) or Gmail App Password

### 1. Clone & Start Backend

```bash
git clone https://github.com/samyiiitm63952/JOB-PORTAL.git
cd "JOB-PORTAL/Backend"
npm install
# Create Backend/.env (see Environment Variables below)
npm run dev
```

### 2. Start Frontend

```bash
cd "../Frontend"
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and connects to `VITE_BACKEND_URL ?? "http://localhost:5011"`.

---

## Environment Variables

Create `Backend/.env` (never commit `.env` or `k8s/*-secret.yaml`):

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `PORT` | Recommended | `5001` | Server port (set to `5011` for local dev / K8s) |
| `FRONTEND_URL` | Yes (Prod) | — | Deployed frontend origin for strict CORS (e.g., `https://job-portal-pi-ebon.vercel.app`) |
| `MONGODB_URI` | Yes | — | MongoDB connection string |
| `JWT_SECRET` | Yes | — | Secret key for signing JWT session cookies |
| `GEMINI_API_KEY` | Yes (AI) | — | Google Gemini API key for ChatBot 2.0 & PDF Resume Parser |
| `BREVO_EMAIL_OTP` | Yes (Cloud) | — | Brevo API key for HTTPS OTP delivery (bypasses blocked cloud SMTP) |
| `EMAIL_USER` | Yes | — | Verified sender email address for OTP emails |
| `EMAIL_PASS` | Fallback | — | Gmail App Password if using Nodemailer SMTP fallback locally |
| `CLOUD_NAME` | Yes | — | Cloudinary cloud name |
| `CLOUD_API` | Yes | — | Cloudinary API key |
| `API_SECRET` | Yes | — | Cloudinary API secret |

---

## Future Roadmap

- [ ] Server-side role-based authorization middleware (`Recruiter` vs. `Student` route guards)
- [ ] Route-level `React.lazy` + `Suspense` code splitting in `Frontend/src/App.jsx`
- [ ] Public AI Resume auto-fill on registration (`Register.jsx`)
- [ ] Redis Cache-Aside for `/api/job/get` and distributed rate limiting across multi-pod K8s replicas

---

## Author & Contact

**Samad Khan** (`samyiiitm63952`)

- **GitHub:** [@samyiiitm63952](https://github.com/samyiiitm63952)
- **Repository:** [samyiiitm63952/JOB-PORTAL](https://github.com/samyiiitm63952/JOB-PORTAL)
- **Email:** [samadkhan946148@gmail.com](mailto:samadkhan946148@gmail.com)
