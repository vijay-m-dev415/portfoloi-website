const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a blog title'],
    trim: true,
  },
  summary: {
    type: String,
    required: [true, 'Please add a short summary'],
    maxlength: 300,
  },
  content: {
    type: String,
    required: [true, 'Please add the blog content (Markdown supported)'],
  },
  tags: {
    type: [String],
    default: [],
  },
  readTime: {
    type: String,
    default: '5 min read',
  },
  coverImage: {
    type: String,
    default: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Blog', BlogSchema);
