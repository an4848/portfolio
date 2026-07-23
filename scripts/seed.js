// Run with: npm run seed
// Populates your MongoDB with a few sample projects so the site isn't empty.
// Feel free to edit the sampleProjects array below with your real projects.
require("node:dns/promises").setServers(["8.8.8.8", "1.1.1.1"]);
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('../models/Project');

const sampleProjects = [
  {
    title: "Anti-Prompt Injection Defense Framework",
    description: "A Python-based security middleware system developed during a hackathon to protect language models against malicious prompt injection attacks.",
    tags: ["Python", "Cybersecurity", "Hackathon"]
  },
  {
    title: "Arduino-Based Fire Alert System",
    description: "A hardware and data system calibrated specifically for the Uttarakhand region. It processes historical NASA data (2020–2024) to predict and alert users of potential fire hazards.",
    tags: ["Arduino", "Hardware", "Data Processing"]
  },
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB, seeding...');
    await Project.deleteMany({});
    await Project.insertMany(sampleProjects);
    console.log(`Inserted ${sampleProjects.length} sample projects.`);
    process.exit(0);
  })
  .catch((err) => {
    console.error('Error seeding database:', err.message);
    process.exit(1);
  });
