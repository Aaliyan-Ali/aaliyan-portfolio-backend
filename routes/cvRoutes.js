// backend/routes/cvRoutes.js
const express = require('express');
const router = express.Router();
const CV = require('../models/CV');
const { protect } = require('../middleware/authMiddleware');

// GET public CV data
router.get('/', async (req, res) => {
  try {
    let cv = await CV.findOne();
    if (!cv) {
      return res.status(404).json({ message: 'CV not found' });
    }
    res.json(cv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT update CV (admin only)
router.put('/', protect, async (req, res) => {
  try {
    let cv = await CV.findOne();
    if (!cv) {
      cv = new CV(req.body);
    } else {
      Object.assign(cv, req.body);
    }
    const updatedCV = await cv.save();
    res.json(updatedCV);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;