// routes/visits.js
const express = require('express');
const router = express.Router();
const Visit = require('../models/Visit');

// Tiny helper to pull a rough browser + device name out of the
// User-Agent header, so we don't need an extra npm dependency.
function parseUserAgent(uaString = '') {
  let browser = 'Unknown';
  if (/edg/i.test(uaString)) browser = 'Edge';
  else if (/chrome/i.test(uaString)) browser = 'Chrome';
  else if (/firefox/i.test(uaString)) browser = 'Firefox';
  else if (/safari/i.test(uaString)) browser = 'Safari';

  let device = 'Desktop';
  if (/mobile/i.test(uaString)) device = 'Mobile';
  else if (/tablet|ipad/i.test(uaString)) device = 'Tablet';

  return { browser, device };
}

// (a) POST /api/visits
// Writes a new visit record to MongoDB.
// Body (optional): { "page": "/about" }
router.post('/', async (req, res) => {
  try {
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const { browser, device } = parseUserAgent(userAgent);
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    const visit = new Visit({
      page: req.body.page || '/',
      userAgent,
      browser,
      device,
      ip
    });

    const savedVisit = await visit.save();
    res.status(201).json({
      message: 'Visit logged successfully',
      data: savedVisit
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error logging visit', error: err.message });
  }
});

// (b) GET /api/visits/stats
// Returns aggregated data: total count + last N entries.
router.get('/stats', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const totalVisits = await Visit.countDocuments();
    const lastVisits = await Visit.find()
      .sort({ timestamp: -1 })
      .limit(limit);

    res.status(200).json({
      totalVisits,
      lastVisits
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching stats', error: err.message });
  }
});

module.exports = router;
