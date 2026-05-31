const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const { protect } = require('../middleware/authMiddleware');

// @desc    Get all blogs
// @route   GET /api/blogs
// @access  Public
router.get('/', async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Get single blog
// @route   GET /api/blogs/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }
    res.json({ success: true, data: blog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Create new blog
// @route   POST /api/blogs
// @access  Private (Admin)
router.post('/', protect, async (req, res) => {
  const { title, summary, content, tags, readTime, coverImage } = req.body;

  if (!title || !summary || !content) {
    return res.status(400).json({ success: false, message: 'Please include title, summary, and content' });
  }

  try {
    const blog = new Blog({
      title,
      summary,
      content,
      tags: Array.isArray(tags) ? tags : tags.split(',').map(s => s.trim()),
      readTime: readTime || '5 min read',
      coverImage,
    });

    await blog.save();
    res.status(201).json({ success: true, data: blog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Update blog
// @route   PUT /api/blogs/:id
// @access  Private (Admin)
router.put('/:id', protect, async (req, res) => {
  try {
    let blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    const { title, summary, content, tags, readTime, coverImage } = req.body;

    const fieldsToUpdate = {};
    if (title) fieldsToUpdate.title = title;
    if (summary) fieldsToUpdate.summary = summary;
    if (content) fieldsToUpdate.content = content;
    if (tags) fieldsToUpdate.tags = Array.isArray(tags) ? tags : tags.split(',').map(s => s.trim());
    if (readTime) fieldsToUpdate.readTime = readTime;
    if (coverImage) fieldsToUpdate.coverImage = coverImage;

    blog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $set: fieldsToUpdate },
      { new: true, runValidators: true }
    );

    res.json({ success: true, data: blog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Delete blog
// @route   DELETE /api/blogs/:id
// @access  Private (Admin)
router.delete('/:id', protect, async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    await blog.deleteOne();
    res.json({ success: true, data: {} });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
