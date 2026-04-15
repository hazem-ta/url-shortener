const express = require('express');
const { body, validationResult, query } = require('express-validator');
const mongoose = require('mongoose');
const ShortUrl = require('../models/Url');
const auth = require('../middleware/auth');

const router = express.Router();

const isValidUrl = (url) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.post('/',
  auth,
  [
    body('originalUrl').trim().notEmpty().withMessage('URL is required')
      .custom((value) => {
        if (!isValidUrl(value)) {
          throw new Error('Invalid URL format');
        }
        return true;
      })
  ],
  validate,
  async (req, res) => {
    const { originalUrl } = req.body;

    try {
      let url = await ShortUrl.findOne({ originalUrl, user: req.user });

      if (url) {
        return res.json(url);
      }

      url = new ShortUrl({
        originalUrl,
        user: req.user
      });

      await url.save();
      res.json(url);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

router.get('/',
  auth,
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
  ],
  validate,
  async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;

      const urls = await ShortUrl.find({ user: req.user })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await ShortUrl.countDocuments({ user: req.user });

      res.json({
        urls,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
          totalUrls: total
        }
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

router.delete('/:id', auth, async (req, res) => {
    try {
      if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ error: 'Invalid URL ID' });
      }

      const url = await ShortUrl.findOne({ _id: req.params.id, user: req.user });

      if (!url) {
        return res.status(404).json({ error: 'URL not found' });
      }

      await url.deleteOne();
      res.json({ message: 'URL deleted' });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
);

module.exports = router;
