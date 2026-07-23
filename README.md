# Portfolio Site (Node.js + Express + MongoDB)

A personal portfolio site where projects live in MongoDB and are rendered dynamically,
plus a contact form that saves messages to the database.

## Project structure

```
portfolio-site/
├── server.js           # Express app entry point
├── models/              # Mongoose schemas (Project, Message)
├── routes/               # API routes (/api/projects, /api/messages)
├── public/               # Frontend (HTML/CSS/JS) — served as static files
├── scripts/seed.js       # Adds sample projects to your database
├── .env.example          # Template for your environment variables
└── package.json
```

## 1. Run it locally

### a) Install dependencies
```bash
npm install
```

### b) Create a free MongoDB Atlas cluster
1. Go to https://www.mongodb.com/cloud/atlas/register and sign up (free).
2. Create a free "M0" cluster (any cloud provider/region is fine).
3. Under **Database Access**, create a database user with a username and password.
4. Under **Network Access**, click "Add IP Address" → "Allow Access from Anywhere" (0.0.0.0/0) — simplest for a student project.
5. Click **Connect** on your cluster → "Drivers" → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### c) Set up your environment variables
```bash
cp .env.example .env
```
Open `.env` and paste your connection string into `MONGODB_URI`, filling in your real username/password. Keep the `/portfolio` database name in the URI (or change it to whatever you prefer) — Mongoose creates it automatically.

### d) Seed some sample data (optional but recommended)
```bash
npm run seed
```
This adds 2 sample projects so the site isn't empty. Edit `scripts/seed.js` with your real projects, or just add them later via the API (see below).

### e) Start the server
```bash
npm start
```
Visit **http://localhost:3000** — you should see your site with projects loaded from MongoDB.

## 2. Adding your real projects

You have two options:

**Option A — edit and re-run the seed script** (easiest): edit `scripts/seed.js` with your real projects and run `npm run seed` again.

**Option B — use the API directly**, e.g. with `curl`:
```bash
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"title":"My Drone Project","description":"An autonomous drone navigation system.","techStack":["Python","OpenCV"],"github":"https://github.com/you/repo","featured":true}'
```

⚠️ Note: the POST/DELETE routes are currently **open** (no login required) so you can easily add projects while building. Before sharing the live link publicly, consider adding a simple password check to those routes so strangers can't edit your site.

## 3. Deploy it live (Render + MongoDB Atlas)

Your MongoDB Atlas cluster from step 1 is already cloud-hosted — you don't need to redo that part.

### a) Push your code to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
```
Create a new repo on GitHub, then:
```bash
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```
(`.env` is already excluded via `.gitignore` — never commit it.)

### b) Deploy on Render
1. Go to https://render.com and sign up (free) with GitHub.
2. Click **New +** → **Web Service** → connect your GitHub repo.
3. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. Under **Environment Variables**, add:
   - `MONGODB_URI` = your Atlas connection string (same as your local `.env`)
5. Click **Create Web Service**. Render will build and deploy — takes a few minutes.
6. Your site will be live at something like `https://your-app-name.onrender.com`.

**Note:** Render's free tier spins down after 15 minutes of inactivity, so the first request after idling can take ~30-50 seconds to wake up. This is normal for free hosting.

### c) Seed your production database (optional)
Run this once from your local machine, pointing at your Atlas URI (which is the same database Render uses):
```bash
npm run seed
```

## 4. Next steps / ideas to extend this
- Add a simple password-protected `/admin` page to add/edit/delete projects through a UI instead of the API directly.
- Add image uploads for project screenshots (e.g. using Cloudinary's free tier).
- Add a blog section with posts stored in MongoDB, similar to the projects collection.
- Add form validation feedback (e.g. highlight empty fields in red).
