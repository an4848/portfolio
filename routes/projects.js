const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// GET /api/projects - fetch all projects, featured first, newest first
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// POST /api/projects - add a new project
// (In a real deployed site, you'd protect this with an admin password/auth.
//  For now it's open so you can add projects easily via Postman/curl.)
router.post('/', async (req, res) => {
  try {
    const { title, description, techStack, link, github, featured } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'title and description are required' });
    }

    const project = new Project({ title, description, techStack, link, github, featured });
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// DELETE /api/projects/:id - remove a project
router.delete('/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

module.exports = router;
