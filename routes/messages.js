const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// POST /api/messages - save a contact form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'name, email, and message are all required' });
    }

    const newMessage = new Message({ name, email, message });
    await newMessage.save();
    res.status(201).json({ message: 'Thanks! Your message has been received.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save message' });
  }
});

// GET /api/messages - view all messages (this is your "inbox")
// In a real deployed site, protect this route with a password/auth
// so strangers can't read your messages.
router.get('/', async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

module.exports = router;
