// Add these lines to your EXISTING server.js (the one already
// connected to MongoDB and deployed on Render). Don't create a
// second server file — just merge this in.

const visitsRouter = require('./routes/visits');

// ... after you set up express.json() middleware and your
// mongoose.connect(...) call ...

app.use(express.json()); // make sure this exists once, if not already there
app.use('/api/visits', visitsRouter);

// That's it — this gives you:
//   POST /api/visits         -> logs a new visit
//   GET  /api/visits/stats   -> total count + last N visits
