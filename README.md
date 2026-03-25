# Nikhil Vinnakota — Portfolio

> Full-Stack & AI/ML Engineer · React + Vite · Spring Boot · Gmail SMTP
>
> **Total hosting cost: $0**

---

## What's in this project

```
portfolio/
├── frontend/        React + Vite (UI)
├── backend/         Spring Boot (contact form API)
├── docker-compose.yml
├── .env.example
└── README.md  ← you are here
```

---

## Prerequisites — install these first

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 20+ | https://nodejs.org |
| Java JDK | 17+ | https://adoptium.net |
| Maven | 3.9+ | https://maven.apache.org |
| Git | any | https://git-scm.com |

> Optional for Docker: https://docs.docker.com/get-docker/

---

## STEP 1 — Clone / open the project

If you downloaded the zip, extract it. If you're starting fresh:

```bash
cd portfolio   # navigate into the folder
```

---

## STEP 2 — Create your .env file

```bash
cp .env.example .env
```

Open `.env` in any text editor. You'll fill in the Gmail App Password next.

---

## STEP 3 — Get your Gmail App Password (free, takes 2 min)

This lets Spring Boot send emails from your Gmail without using your real password.

1. Go to: https://myaccount.google.com/security
2. Make sure **2-Step Verification** is ON (required)
3. Search for **"App passwords"** in the search bar at the top
4. Click **App passwords**
5. Name it anything (e.g. "Portfolio Backend") → click **Create**
6. Google shows you a 16-character password like `abcd efgh ijkl mnop`
7. Copy it (spaces don't matter) and paste it into your `.env`:

```
GMAIL_APP_PASSWORD=abcdefghijklmnop
```

---

## STEP 4 — Run locally

### Option A — Separate terminals (recommended for development)

**Terminal 1 — Backend:**
```bash
cd backend
mvn spring-boot:run
```
> Backend starts at http://localhost:8080
> Test it: http://localhost:8080/api/health  → should return {"status":"ok"}

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
```
> Frontend starts at http://localhost:5173
> Open this in your browser — you'll see the full portfolio!

### Option B — Docker (runs everything together)

```bash
cp .env.example .env   # fill in your Gmail App Password first!
docker-compose up --build
```
> Open http://localhost → full portfolio running in Docker

---

## STEP 5 — Test the contact form locally

1. Open http://localhost:5173
2. Scroll to the Contact section
3. Fill in a test name, email, message → Submit
4. Check your Gmail inbox (vinnakota.nikhil@gmail.com) — you should get the email!

---

## STEP 6 — Push to GitHub

```bash
cd portfolio   # make sure you're in the root
git init
git add .
git commit -m "feat: initial portfolio"
```

Create a new repo on GitHub (https://github.com/new):
- Name: `portfolio` (or anything you like)
- Visibility: Public or Private (both work)
- Do NOT add README/gitignore — you already have them

```bash
git remote add origin https://github.com/bv258njit/portfolio.git
git branch -M main
git push -u origin main
```

---

## STEP 7 — Deploy the Backend to Render.com (FREE)

Render gives you a free web service — perfect for the Spring Boot API.

1. Go to https://render.com → **Sign Up** (use GitHub login)
2. Click **New +** → **Web Service**
3. Connect your GitHub account → Select your `portfolio` repo
4. Fill in the settings:
   - **Name:** `nikhil-portfolio-backend`
   - **Root Directory:** `backend`
   - **Runtime:** `Docker`
   - **Branch:** `main`
5. Click **Add Environment Variable** for each of these:

   | Key | Value |
   |-----|-------|
   | `GMAIL_USERNAME` | `vinnakota.nikhil@gmail.com` |
   | `GMAIL_APP_PASSWORD` | `your-16-char-app-password` |
   | `EMAIL_TO` | `vinnakota.nikhil@gmail.com` |
   | `CORS_ORIGINS` | `https://your-site.netlify.app` (fill in after step 8) |

6. Click **Create Web Service**
7. Wait ~3–5 minutes for the first build
8. Copy your backend URL — it looks like: `https://nikhil-portfolio-backend.onrender.com`

> ⚠️ Free tier note: The service "sleeps" after 15 min of no traffic.
> First request after sleep takes ~30 seconds. This is fine for a portfolio.

---

## STEP 8 — Deploy the Frontend to Netlify (FREE)

1. Go to https://netlify.com → **Sign Up** (use GitHub login)
2. Click **Add new site** → **Import an existing project** → **GitHub**
3. Select your `portfolio` repo
4. Fill in the settings:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
5. Click **Add environment variable**:
   - Key: `VITE_API_URL`
   - Value: `https://nikhil-portfolio-backend.onrender.com` (from step 7)
6. Click **Deploy site**
7. Netlify gives you a URL like `https://nikhil-vinnakota.netlify.app`

---

## STEP 9 — Connect them together

1. Go back to **Render** → your backend service → **Environment**
2. Update `CORS_ORIGINS` to your Netlify URL:
   ```
   https://nikhil-vinnakota.netlify.app
   ```
3. Click **Save Changes** → Render auto-redeploys

4. Test the live contact form on your Netlify URL → email should arrive in Gmail ✅

---

## STEP 10 — Custom domain (optional, still FREE)

If you want `nikhilvinnakota.dev` or similar:

- Domains on Porkbun/Cloudflare typically cost ~$10/year
- Once you have a domain, add it in Netlify: **Site settings → Domain management → Add custom domain**
- Netlify gives you free HTTPS automatically

---

## Future updates

Every time you push to `main`:
- **Netlify** auto-rebuilds and deploys the frontend (~1 min)
- **Render** auto-rebuilds and deploys the backend (~3–5 min)

No manual steps needed after initial setup!

---

## Project links

- GitHub: https://github.com/bv258njit
- LinkedIn: https://www.linkedin.com/in/nikhil-v-556250379
- Email: vinnakota.nikhil@gmail.com
