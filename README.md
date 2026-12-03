<div align="center">

<br />

<!-- Brand Mark -->
<img src="Frontend/public/favicon.svg" alt="Intern Portal Emblem" width="56" height="56" />

# Intern Portal

**A full-stack talent acquisition and career discovery platform engineered with role-adaptive theming, OTP-verified onboarding, and end-to-end application lifecycle tracking.**

<p>
  <a href="#system-architecture">Architecture</a> •
  <a href="#important-application-workflows">Workflows</a> •
  <a href="#api-overview">API Reference</a> •
  <a href="#database-design">Database Schema</a> •
  <a href="#local-installation--setup">Quick Start</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=0B0F19" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Express-5.2-111827?style=for-the-badge&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Cloudinary-Media_Pipeline-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" alt="Cloudinary" />
</p>

</div>

---

## Overview

**Intern Portal** is a MERN-stack hiring platform built around two distinct, purpose-built experiences—**Candidates (`Student`)** and **Hiring Teams (`Recruiter`)**. Rather than treating job boards as static listing pages, the platform unifies email-verified registration, cloud-hosted resume and company asset pipelines, multi-criteria job discovery, bookmarking, and real-time application status management in a single cohesive system.

---

## Problem Statement & Solution

<table>
  <thead>
    <tr>
      <th width="50%">The Hiring Friction</th>
      <th width="50%">The Intern Portal Solution</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Unverified signups &amp; noisy accounts</strong> pollute recruiter applicant pools with disposable or mistyped emails.</td>
      <td><strong>6-Digit Email OTP Verification</strong> backed by Gmail SMTP (Nodemailer) and a MongoDB 10-minute TTL index ensures every registered user owns their inbox.</td>
    </tr>
    <tr>
      <td><strong>Fragmented job discovery</strong> forces candidates to sift through uncategorized listings without structured filtering.</td>
      <td><strong>Multi-dimensional filtering</strong> across Location, Industry, Experience, and Salary bands paired with instant keyword search and persistent job bookmarks.</td>
    </tr>
    <tr>
      <td><strong>Clunky file handling</strong> breaks across local disk storage in ephemeral cloud environments.</td>
      <td><strong>Stateless Memory-to-Cloudinary Pipeline</strong> streams resumes (<code>raw</code>) and avatars/company logos (<code>image</code>) directly from <code>multer.memoryStorage()</code> via DataURIs.</td>
    </tr>
    <tr>
      <td><strong>Context switching between roles</strong> creates cluttered navigation and confusing UI states.</td>
      <td><strong>Role-Adaptive Interface &amp; Visual Identity</strong> dynamically switches routes, navigation, and theme accents (Violet <code>#6B3AC2</code> for Students, Ember <code>#FA4F09</code> for Recruiters).</td>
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
          <li><strong>OTP-Gated Onboarding:</strong> Two-step registration with 6-digit email verification and optional profile avatar upload.</li>
          <li><strong>Smart Discovery &amp; Filtering:</strong> Filter listings by Location, Industry, Experience (0–7+ yrs), and Salary tiers (0–200k+), plus keyword search.</li>
          <li><strong>Saved Jobs (Bookmarks):</strong> Toggle and view bookmarked opportunities populated with company metadata.</li>
          <li><strong>One-Click Applications:</strong> Apply directly to open roles with duplicate-application protection.</li>
          <li><strong>Application Tracker:</strong> Monitor every submitted application's live status (<code>pending</code>, <code>accepted</code>, <code>rejected</code>).</li>
          <li><strong>Profile &amp; Resume Vault:</strong> Edit bio, skills array, contact info, profile photo, and upload PDF/document resumes to Cloudinary.</li>
        </ul>
      </td>
      <td>
        <ul>
          <li><strong>Company Management:</strong> Register organizations and configure company profiles (name, description, website, location, and logo).</li>
          <li><strong>Job Publishing:</strong> Create structured job postings with requirements, salary, experience level, job type, and headcount/position.</li>
          <li><strong>Recruiter Job Dashboard:</strong> View and manage all listings created under the authenticated recruiter account.</li>
          <li><strong>Applicant Pipeline Review:</strong> Inspect every candidate who applied to a posting, including profile details and resume links.</li>
          <li><strong>Status Decisioning:</strong> Transition applicant statuses between <code>pending</code>, <code>accepted</code>, and <code>rejected</code>.</li>
          <li><strong>Dedicated Admin Navigation:</strong> Streamlined navbar routing directly to <code>/admin/companies</code> and <code>/admin/jobs</code>.</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

### Platform Engineering Highlights

- **Role-Adaptive Theme Transitions (`App.jsx`):** Logging in triggers a one-time blurred gradient sweep (`animate-login-sweep`) and sparkle-dot overlay tailored to the user's role (`#6B3AC2` violet for Students; `#FA4F09` ember orange for Recruiters).
- **Vite ESM-Safe State Persistence (`redux/store.js`):** Uses a custom async `localStorage` adapter with `redux-persist` to avoid CommonJS/ESM interop issues under Vite 8 while preserving `auth`, `job`, `company`, and `application` state across reloads.
- **Database Seeding Suite:** Includes dedicated seed scripts (`seed.js`, `seedCompanies.js`, `seedMoreCompanies.js`, `seedAdminJobs.js`) powered by `@faker-js/faker` and Mongoose for rapid local testing.

---

## User Roles & Permissions

| Capability | Guest (Unauthenticated) | Student | Recruiter |
| :--- | :---: | :---: | :---: |
| Browse & search public job listings | Yes | Yes | Yes |
| View individual job details | Yes | Yes | Yes |
| Register with 6-digit Email OTP | Yes | — | — |
| Apply to jobs & track application status | — | Yes | — |
| Bookmark / unbookmark jobs | — | Yes | Yes (API) |
| Update profile, skills, photo & resume | — | Yes | Yes |
| Register & update companies | — | — | Yes |
| Post jobs & review / update applicants | — | — | Yes |

> **Implementation Note:** Authentication is enforced server-side via HTTP-only JWT cookies (`authenticateToken`), and login verifies `user.role === role`. Role-specific views are routed in the React frontend; see [Security Considerations](#security-considerations) for recommended server-side RBAC hardening.

---

## Technology Stack

| Layer | Technologies & Versions | Purpose |
| :--- | :--- | :--- |
| **Frontend Core** | React `19.2.8`, Vite `8.2.0`, React Router DOM `7.18.2` | Component architecture, fast HMR bundling, and client-side routing |
| **State & Networking** | Redux Toolkit `2.12.0`, React Redux `9.3.0`, Redux Persist `6.0.0`, Axios `1.19.0` | Persistent global state and credentialed REST API communication |
| **Styling & UI** | Tailwind CSS `v4.3.3`, shadcn/ui, `@base-ui/react`, `tw-animate-css`, Lucide React, React Icons, Embla Carousel, Sonner | Utility-first styling, accessible primitives, carousels, and toast notifications |
| **Backend Runtime** | Node.js (ESM), Express `5.2.1`, `cookie-parser`, `cors`, `dotenv` | RESTful API server, middleware pipeline, and cookie session handling |
| **Database & ODM** | MongoDB, Mongoose `9.9.1` | Document modeling, relational population, and TTL-indexed OTP storage |
| **Auth & Security** | `jsonwebtoken` `9.0.3`, `bcryptjs` `3.0.3` | Stateless JWT tokens in `httpOnly` cookies and salted password hashing |
| **File & Media Pipeline** | `multer` `2.2.0`, `datauri` `4.1.0`, `cloudinary` `2.11.0` | In-memory multipart parsing and cloud storage for resumes, avatars, and logos |
| **Email & Tooling** | `nodemailer` `10.4.0`, `@faker-js/faker` `10.6.0`, `nodemon` `3.1.14` | Gmail SMTP OTP delivery, synthetic data seeding, and dev hot-reload |

---

## System Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend — React 19 + Vite 8"]
        UI["Pages & Role Views<br/>(Student / Recruiter)"]
        Store["Redux Toolkit +<br/>redux-persist (localStorage)"]
        HTTP["Axios Client<br/>(withCredentials: true)"]
        UI <--> Store
        UI --> HTTP
    end

    subgraph Server["Backend — Express 5 API"]
        MW["Middleware<br/>CORS • JSON • cookie-parser<br/>authenticateToken (JWT)<br/>multer (memoryStorage)"]
        Routes["Route Modules<br/>/api/users • /api/company<br/>/api/job • /api/application"]
        Controllers["Controllers & DataURI"]
        HTTP -->|REST over HTTP| MW --> Routes --> Controllers
    end

    subgraph Data["Persistence & External Services"]
        Mongo[("MongoDB<br/>Users, Companies, Jobs,<br/>Applications, OTPs (TTL)")]
        Cloud["Cloudinary<br/>Resumes (raw) &<br/>Photos / Logos (image)"]
        SMTP["Gmail SMTP<br/>Nodemailer OTP Service"]
    end

    Controllers <-->|Mongoose 9| Mongo
    Controllers -->|Upload Stream| Cloud
    Controllers -->|6-Digit OTP| SMTP
```

---

## Database Design

The MongoDB schema uses Mongoose references (`ObjectId`) to model users, companies, jobs, applications, and ephemeral OTP verification records:

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        String fullname
        String email UK
        String phoneNumber UK
        String password
        String role "Student | Recruiter"
        ObjectId[] bookmarks FK
        Object profile "bio, skills[], resume, resumeOriginalname, company, profilePhoto"
    }

    COMPANY {
        ObjectId _id PK
        String name UK
        String description
        String website
        String location
        String logo
        ObjectId[] userId FK
    }

    JOB {
        ObjectId _id PK
        String title
        String description
        String[] requirements
        String location
        Number salary
        Number experience
        ObjectId company FK
        String position
        String jobType
        ObjectId created_by FK
        ObjectId[] application FK
    }

    APPLICATION {
        ObjectId _id PK
        ObjectId job FK
        ObjectId applicant FK
        String status "pending | accepted | rejected"
    }

    OTP {
        ObjectId _id PK
        String email
        String otp
        Date createdAt "TTL expires: 600s"
    }

    USER ||--o{ COMPANY : "manages (userId)"
    USER ||--o{ JOB : "posts (created_by)"
    USER ||--o{ APPLICATION : "submits (applicant)"
    USER }o--o{ JOB : "bookmarks"
    COMPANY ||--o{ JOB : "hosts (company)"
    JOB ||--o{ APPLICATION : "receives (application)"
```

---

## Important Application Workflows

### 1. OTP-Verified Registration & JWT Session Flow

```mermaid
sequenceDiagram
    actor User
    participant FE as React Frontend
    participant API as Express Auth Controller
    participant DB as MongoDB (Otp & User)
    participant Mail as Gmail SMTP (Nodemailer)
    participant Cloud as Cloudinary

    User->>FE: Fill registration form & submit
    FE->>API: POST /api/users/send-otp { email }
    API->>DB: Check existing User & store 6-digit OTP (10m TTL)
    API->>Mail: sendOtpEmail(email, otp)
    API-->>FE: 200 OK (Open OtpModal)

    User->>FE: Enter 6-digit OTP (+ optional profile photo)
    FE->>API: POST /api/users/register (multipart/form-data)
    API->>DB: Validate OTP against Otp collection
    opt Profile photo attached
        API->>Cloud: Upload DataURI image
        Cloud-->>API: secure_url
    end
    API->>DB: Hash password (bcrypt), save User, and delete OTP
    API-->>FE: 200 OK (Account created)

    User->>FE: Login with email, password & role
    FE->>API: POST /api/users/login
    API->>DB: Verify credentials & user.role === role
    API-->>FE: 200 OK + Set-Cookie: token (httpOnly, sameSite=Strict)
```

### 2. Job Application & Recruiter Review Pipeline

```mermaid
sequenceDiagram
    actor Student
    actor Recruiter
    participant FE as React Frontend
    participant API as Express Job/Application API
    participant DB as MongoDB

    Recruiter->>API: POST /api/job/post (JWT Cookie)
    API->>DB: Create Job linked to Company & created_by

    Student->>FE: Browse / Filter jobs (/jobs or /Browse)
    Student->>API: GET /api/application/apply/:jobId (JWT Cookie)
    API->>DB: Verify no duplicate Application and create pending record
    API->>DB: Push application._id to Job.application[]
    API-->>FE: 200 OK (Application submitted)

    Recruiter->>FE: Open /admin/jobs/:id/applicants
    FE->>API: GET /api/application/:id/applicants
    API->>DB: Populate Job.application -> applicant
    API-->>FE: Applicant list + resume URLs

    Recruiter->>API: POST /api/application/status/:appId/update { status }
    API->>DB: Update Application.status (accepted / rejected)
    API-->>FE: 200 OK (Status reflected in Student AppliedJob view)
```

---

## API Overview

Base URL (local development): `http://localhost:5011`

### Authentication & User Profile (`/api/users`)

| Method | Endpoint | Auth | Upload (`multer`) | Description |
| :--- | :--- | :---: | :---: | :--- |
| `POST` | `/api/users/send-otp` | — | — | Generates a 6-digit OTP (10m TTL) and emails it via Nodemailer |
| `POST` | `/api/users/register` | — | `file` (optional) | Verifies OTP, uploads optional avatar, hashes password, creates user |
| `POST` | `/api/users/login` | — | — | Authenticates credentials + role; sets `httpOnly` `token` cookie |
| `GET` | `/api/users/logout` | — | — | Clears the `token` cookie |
| `POST` | `/api/users/profile/update` | JWT | `file` (optional) | Updates user profile fields, skills, and uploads resume (`raw`) |
| `POST` | `/api/users/profile/photo` | JWT | `file` (required) | Uploads and updates user profile photo (`image`) |
| `POST` | `/api/users/bookmark/:id` | JWT | — | Toggles a job ID in the authenticated user's `bookmarks` array |
| `GET` | `/api/users/bookmarks` | JWT | — | Returns populated bookmarked jobs with company details |

### Companies (`/api/company`)

| Method | Endpoint | Auth | Upload (`multer`) | Description |
| :--- | :--- | :---: | :---: | :--- |
| `POST` | `/api/company/register` | JWT | — | Registers a new company linked to `req.id` |
| `GET` | `/api/company/get` | JWT | — | Lists all companies belonging to the authenticated user |
| `GET` | `/api/company/get/:id` | JWT | — | Retrieves a single company by ID |
| `PUT` | `/api/company/update/:id` | JWT | `file` (optional) | Updates company metadata and optional Cloudinary logo |

### Jobs (`/api/job`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `POST` | `/api/job/post` | JWT | Creates a new job listing (prevents duplicate title per company) |
| `GET` | `/api/job/get` | — | Searches jobs across title, description, requirements, location, type, position (`?keyword=`) |
| `GET` | `/api/job/get/:id` | — | Retrieves a single job with populated `application` references |
| `GET` | `/api/job/getadminjobs` | JWT | Lists all jobs created by the authenticated recruiter (`created_by`) |

### Applications (`/api/application`)

| Method | Endpoint | Auth | Description |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/application/apply/:id` | JWT | Submits an application for job `:id` (blocks duplicate applications) |
| `GET` | `/api/application/get` | JWT | Returns all jobs applied to by the authenticated student |
| `GET` | `/api/application/:id/applicants` | JWT | Returns a job with populated applicants for recruiter review |
| `POST` | `/api/application/status/:id/update` | JWT | Updates application `:id` status (`pending`, `accepted`, `rejected`) |

---

## Project Folder Structure

```text
JOB PORTAL/
├── Backend/
│   ├── controllers/               # Business logic (auth, user, company, job, application)
│   ├── middleware/
│   │   ├── isAuthenticated.js     # JWT cookie verification middleware
│   │   └── multer.js              # In-memory single-file upload ("file" field)
│   ├── models/                    # Mongoose schemas (User, Company, Job, Application, Otp)
│   ├── routes/                    # Express 5 route definitions
│   ├── utils/
│   │   ├── cloudinary.js          # Cloudinary v2 SDK configuration
│   │   ├── datauri.js             # Buffer-to-DataURI converter
│   │   ├── db.js                  # MongoDB connection helper
│   │   └── nodemailer.js          # Gmail SMTP transporter & HTML OTP email template
│   ├── seed.js                    # Sample job records seeder
│   ├── seedAdminJobs.js           # Recruiter job postings seeder
│   ├── seedCompanies.js           # Initial company records seeder
│   ├── seedMoreCompanies.js       # Additional faker-generated companies seeder
│   ├── index.js                   # Express app entry point
│   └── package.json
│
├── Frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/                # Static SVGs and starter assets
│   │   ├── components/
│   │   │   ├── admincomponents/   # Recruiter dashboard (Companies, PostJob, Applicants)
│   │   │   ├── authentication/    # Login, Register, and OtpModal
│   │   │   ├── components_lite/   # Student & shared views (Home, Jobs, Filtercard, Profile, Details)
│   │   │   └── ui/                # Reusable shadcn/ui & Base UI primitives
│   │   ├── hooks/                 # Custom data-fetching hooks (useGetAllJobs, etc.)
│   │   ├── redux/                 # Store + slices (auth, job, company, application)
│   │   ├── utils/
│   │   │   └── data.js            # Backend API endpoint constants
│   │   ├── App.jsx                # Router configuration & role-adaptive theme effects
│   │   └── main.jsx
│   ├── vite.config.js
│   └── package.json
│
└── .gitignore
```

---

## Visual Preview & Interface Showcase

> **Note:** No rendered application screenshots are currently committed to the repository. To display live previews here, capture screenshots of the running app, place them in `docs/screenshots/`, and embed them below.

In the meantime, here is how the **Frontend Route Map** and **Dual-Theme Visual System** are structured in [`Frontend/src/App.jsx`](Frontend/src/App.jsx):

| Experience | Routes | Visual Theme |
| :--- | :--- | :--- |
| **Public & Auth** | `/`, `/login`, `/register`, `/PrivacyPolicy`, `/TermsofService` | Neutral canvas with Ember & Violet brand accents |
| **Student Portal** | `/jobs`, `/Browse`, `/Details/:id`, `/Profile` | Violet accent sweep (`#6B3AC2` → `#9333ea`) & sparkle dots |
| **Recruiter Console** | `/admin/companies`, `/admin/companies/create`, `/admin/companies/:id`, `/admin/jobs`, `/admin/jobs/create`, `/admin/jobs/:id/applicants` | Ember Orange sweep (`#FA4F09` → `#fb923c`) & sparkle dots |

---

## Local Installation & Setup

### Prerequisites

- **Node.js** (v18+ recommended for ESM & Express 5)
- **MongoDB** (local instance or MongoDB Atlas URI)
- **Cloudinary Account** (for profile photos, company logos, and resume uploads)
- **Gmail Account with App Password** (for Nodemailer OTP verification emails)

### 1. Clone the Repository

```bash
git clone https://github.com/samyiiitm63952/JOB-PORTAL.git
cd "JOB-PORTAL"
```

### 2. Configure & Start the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend/` (see [Environment Variables](#environment-variables) below). Set `PORT=5011` so it matches `BACKEND_URL` in `Frontend/src/utils/data.js`.

```bash
npm run dev
```

*(Optional)* Seed sample companies and jobs into your MongoDB database:

```bash
node seedCompanies.js
node seed.js
```

### 3. Configure & Start the Frontend

Open a second terminal from the repository root:

```bash
cd Frontend
npm install
npm run dev
```

The Vite development server will start and print your local URL (typically `http://localhost:5173`).

---

## Environment Variables

Create `Backend/.env` with the following keys (never commit `.env` to version control):

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `PORT` | Recommended | `5001` | Server port; set to `5011` to match `Frontend/src/utils/data.js` |
| `MONGODB_URI` | Yes | — | MongoDB connection string used by `Backend/utils/db.js` |
| `JWT_SECRET` | Yes | — | Secret key for signing and verifying JWT session cookies |
| `CLOUD_NAME` | Yes | — | Cloudinary cloud name (`Backend/utils/cloudinary.js`) |
| `CLOUD_API` | Yes | — | Cloudinary API key (`Backend/utils/cloudinary.js`) |
| `API_SECRET` | Yes | — | Cloudinary API secret (`Backend/utils/cloudinary.js`) |
| `EMAIL_USER` | Yes | — | Gmail address used by Nodemailer to send registration OTPs |
| `EMAIL_PASS` | Yes | — | Gmail App Password for SMTP authentication |

---

## Deployment Instructions

This repository separates the API and SPA into `Backend/` and `Frontend/` without pre-configured platform manifests (`vercel.json`, `render.yaml`, or `Dockerfile`). To deploy to production:

1. **Backend (`Backend/` on Render, Railway, or Fly.io):**
   - Set the root directory to `Backend`, install command to `npm install`, and start command to `node index.js`.
   - Configure all [Environment Variables](#environment-variables) in your hosting provider's dashboard.
   - Restrict `corsOptions.origin` in `Backend/index.js` to your deployed frontend domain instead of `origin: true`.

2. **Frontend (`Frontend/` on Vercel or Netlify):**
   - Update `BACKEND_URL` in `Frontend/src/utils/data.js` from `http://localhost:5011` to your deployed backend URL (or refactor to `import.meta.env.VITE_BACKEND_URL`).
   - Set the root directory to `Frontend`, build command to `npm run build`, and output directory to `dist`.

3. **Cross-Origin Cookie Note:**
   - `Backend/controllers/auth.controller.js` currently sets cookies with `sameSite: 'Strict'` and without `secure: true`. If your frontend and backend are hosted on different domains in production over HTTPS, update cookie options to `sameSite: 'None'` and `secure: true` so browsers send the JWT cookie on cross-origin requests.

---

## Security Considerations

### Implemented Safeguards
- **Password Hashing:** User passwords are hashed with `bcryptjs` (10 salt rounds) prior to persistence.
- **HTTP-Only Session Cookies:** JWTs (`expiresIn: "1d"`) are stored in `httpOnly` cookies (`sameSite: 'Strict'`), mitigating client-side XSS token theft.
- **Ephemeral OTPs:** Registration OTPs are automatically purged by MongoDB's TTL index after 600 seconds (10 minutes) and deleted immediately upon successful registration.
- **In-Memory File Parsing:** `multer.memoryStorage()` prevents unvalidated file writes to the server filesystem.

### Recommended Pre-Production Hardening
- **Server-Side RBAC Middleware:** Add a role-checking middleware (e.g., `requireRole("Recruiter")`) on `/api/company/*`, `/api/job/post`, `/api/job/getadminjobs`, and `/api/application/:id/applicants` so role restrictions are enforced at the API boundary, not only in the UI.
- **Strict CORS Allowlist:** Replace `origin: true` in `Backend/index.js` with an explicit `ALLOWED_ORIGIN` environment variable.
- **File Type & Size Limits:** Configure `limits` and `fileFilter` on `multer` in `Backend/middleware/multer.js` to restrict MIME types and payload sizes.

---

## Future Roadmap

Clear distinction between what exists today and planned engineering upgrades:

- **Implemented:** OTP-verified registration, dual-role login (`Student` / `Recruiter`), role-adaptive UI theming, Cloudinary resume/photo/logo uploads, job posting, keyword + multi-facet filtering, bookmarking, and application status tracking.
- **Planned Enhancements:**
  - [ ] Server-side role-based authorization middleware (`Recruiter` vs `Student` route guards)
  - [ ] Environment-driven `VITE_BACKEND_URL` configuration in `Frontend/src/utils/data.js`
  - [ ] Server-side pagination and filtering on `GET /api/job/get`
  - [ ] Email notifications to candidates when recruiters update application status
  - [ ] Automated integration tests for auth, job posting, and application endpoints

---

## Author & Contact

**Samad Khan** (`samyiiitm63952`)

- **GitHub:** [@samyiiitm63952](https://github.com/samyiiitm63952)
- **Repository:** [samyiiitm63952/JOB-PORTAL](https://github.com/samyiiitm63952/JOB-PORTAL)
- **Email:** [samadkhan946148@gmail.com](mailto:samadkhan946148@gmail.com)
