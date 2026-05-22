// backend/models/Project.js
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  shortDescription: { type: String, required: true },
  cardImage: { type: String, required: true },
  images: [String],
  videoUrl: String,
  fullExplanation: { type: String, required: true },
  technologies: [String],
  liveUrl: String,
  githubUrl: String
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);