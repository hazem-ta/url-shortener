const express = require('express');
const ShortUrl = require('../models/Url');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  const { originalUrl } = req.body;
  
  if (!originalUrl) {
    return res.status(400).json({ error: 'Please provide a URL' });
  }
  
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
});

router.get('/', auth, async (req, res) => {
  try {
    const urls = await ShortUrl.find({ user: req.user }).sort({ createdAt: -1 });
    res.json(urls);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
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
});

module.exports = router;
