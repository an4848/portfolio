# Ex 3 – Visitor Activity API: Setup & Screenshot Guide

## 1. Add the files to your existing repo

Copy into your existing dynamic-website repo (the one already deployed
on Render with MongoDB):

```
your-repo/
├── models/
│   └── Visit.js          <-- new
├── routes/
│   └── visits.js         <-- new
└── server.js              <-- edit this (see server-integration-snippet.js)
```

In `server.js`, add:
```js
const visitsRouter = require('./routes/visits');
app.use(express.json());
app.use('/api/visits', visitsRouter);
```

Commit and push:
```bash
git add .
git commit -m "Add visitor logging API (POST + GET aggregated stats)"
git push origin main
```

Render will auto-redeploy if you have auto-deploy on. Otherwise trigger
a manual deploy from the Render dashboard.

## 2. Test the POST endpoint (writes to MongoDB)

**Using curl:**
```bash
curl -X POST https://YOUR-APP.onrender.com/api/visits \
  -H "Content-Type: application/json" \
  -d '{"page": "/home"}'
```

**Using Postman:**
- Method: POST
- URL: `https://YOUR-APP.onrender.com/api/visits`
- Body → raw → JSON: `{ "page": "/home" }`
- Send

**Expected response:**
```json
{
  "message": "Visit logged successfully",
  "data": {
    "_id": "...",
    "page": "/home",
    "userAgent": "PostmanRuntime/7.x.x",
    "browser": "Unknown",
    "device": "Desktop",
    "ip": "...",
    "timestamp": "2026-07-31T..."
  }
}
```

📸 **Screenshot 1**: Postman request body (the input you're sending).
📸 **Screenshot 2**: Postman response showing the saved document
(this is your "API writes a new record" proof).

## 3. Test the GET endpoint (reads aggregated data)

```bash
curl https://YOUR-APP.onrender.com/api/visits/stats
```

Or in Postman: GET `https://YOUR-APP.onrender.com/api/visits/stats`

**Expected response:**
```json
{
  "totalVisits": 5,
  "lastVisits": [ /* last 10 visit documents, newest first */ ]
}
```

📸 **Screenshot 3**: Postman response of `/api/visits/stats` showing
total count and the last entries.

## 4. Confirm it in MongoDB Atlas directly

1. Log into MongoDB Atlas → your cluster → Browse Collections.
2. Open your database → you should see a new `visits` collection
   (Mongoose auto-pluralizes the `Visit` model name).
3. Click into it — you'll see the documents you just created via the
   API, with fields: `page`, `userAgent`, `browser`, `device`, `ip`,
   `timestamp`.

📸 **Screenshot 4**: Atlas collection view showing the `visits`
documents — this is your "how it's written on the DB" proof, and it
ties directly to the API calls in Screenshots 1–3 (same data, same
timestamps).

## 5. What to submit

- Live Render URL (your existing dynamic site + this new API)
- GitHub repo link (with the new `models/Visit.js`, `routes/visits.js`,
  and updated `server.js` visible in the commit history)
- The 4 screenshots above, ideally in this order: input → POST
  response → GET stats response → Atlas collection
