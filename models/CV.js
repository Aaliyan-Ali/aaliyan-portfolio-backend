// backend/models/CV.js
const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  title: String,
  company: String,
  dates: String,
  description: String
});

const educationSchema = new mongoose.Schema({
  institution: String,
  degree: String,
  dates: String
});

const cvSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  address: String,
  profile: String,
  imageUrl: String,
  skills: [String],
  experiences: [experienceSchema],
  educations: [educationSchema]
}, { timestamps: true });

module.exports = mongoose.model('CV', cvSchema);