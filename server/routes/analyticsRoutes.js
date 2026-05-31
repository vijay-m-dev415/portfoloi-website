const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const Analytics = require('../models/Analytics');
const { protect } = require('../middleware/authMiddleware');

// Helper to parse User-Agent header
function parseUserAgent(uaString) {
  let browser = 'Unknown';
  let os = 'Unknown';
  let deviceType = 'Desktop';

  if (!uaString) return { browser, os, deviceType };

  // Parse Operating System
  if (uaString.includes('Windows')) os = 'Windows';
  else if (uaString.includes('Macintosh') || uaString.includes('Mac OS')) os = 'Mac OS';
  else if (uaString.includes('Android')) os = 'Android';
  else if (uaString.includes('iPhone') || uaString.includes('iPad')) os = 'iOS';
  else if (uaString.includes('Linux')) os = 'Linux';

  // Parse Browser
  if (uaString.includes('Firefox')) browser = 'Firefox';
  else if (uaString.includes('Chrome') && !uaString.includes('Chromium')) browser = 'Chrome';
  else if (uaString.includes('Safari') && !uaString.includes('Chrome')) browser = 'Safari';
  else if (uaString.includes('Edge') || uaString.includes('Edg')) browser = 'Edge';
  else if (uaString.includes('Opera') || uaString.includes('OPR')) browser = 'Opera';

  // Parse Device Type
  const mobileKeywords = [/mobi/i, /android/i, /iphone/i, /blackberry/i, /windows phone/i];
  const tabletKeywords = [/ipad/i, /tablet/i, /playbook/i, /silk/i];

  if (tabletKeywords.some(keyword => keyword.test(uaString))) {
    deviceType = 'Tablet';
  } else if (mobileKeywords.some(keyword => keyword.test(uaString))) {
    deviceType = 'Mobile';
  } else {
    deviceType = 'Desktop';
  }

  return { browser, os, deviceType };
}

// @desc    Track a page visit
// @route   POST /api/analytics/hit
// @access  Public
router.post('/hit', async (req, res) => {
  const { path } = req.body;

  if (!path) {
    return res.status(400).json({ success: false, message: 'Path is required' });
  }

  try {
    const rawIp = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1';
    // Hash IP for privacy (GDPR compliance)
    const ipHash = crypto.createHash('sha256').update(rawIp).digest('hex');

    const uaString = req.headers['user-agent'];
    const { browser, os, deviceType } = parseUserAgent(uaString);

    const hit = new Analytics({
      path,
      ipHash,
      userAgent: uaString,
      deviceType,
      browser,
      os,
    });

    await hit.save();
    res.status(201).json({ success: true, message: 'Visit registered' });
  } catch (error) {
    console.error('Analytics tracking error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Get aggregated visitor stats
// @route   GET /api/analytics/summary
// @access  Private (Admin)
router.get('/summary', protect, async (req, res) => {
  try {
    // 1. Total page views
    const totalPageviews = await Analytics.countDocuments();

    // 2. Unique visitors (count unique IP hashes)
    const uniqueIPs = await Analytics.distinct('ipHash');
    const totalUniqueVisitors = uniqueIPs.length;

    // 3. Page hits by path
    const pageHits = await Analytics.aggregate([
      { $group: { _id: '$path', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // 4. Device type breakdown
    const devices = await Analytics.aggregate([
      { $group: { _id: '$deviceType', count: { $sum: 1 } } },
    ]);

    // 5. Browser breakdown
    const browsers = await Analytics.aggregate([
      { $group: { _id: '$browser', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    // 6. Hits over time (grouped by day, last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const timeline = await Analytics.aggregate([
      { $match: { timestamp: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          views: { $sum: 1 },
          visitors: { $addToSet: '$ipHash' },
        },
      },
      { $project: { _id: 1, views: 1, visitors: { $size: '$visitors' } } },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      data: {
        totalPageviews,
        totalUniqueVisitors,
        pageHits,
        devices,
        browsers,
        timeline,
      },
    });
  } catch (error) {
    console.error('Analytics aggregation error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
