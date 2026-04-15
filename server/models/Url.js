const mongoose = require('mongoose');
const { customAlphabet } = require('nanoid');

const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);

const urlSchema = new mongoose.Schema({
  originalUrl: { type: String, required: true, index: true },
  shortCode: { type: String, unique: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  clicks: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, index: true }
});

urlSchema.index({ user: 1, createdAt: -1 });

urlSchema.pre('save', function(next) {
  if (!this.shortCode) {
    this.shortCode = nanoid();
  }
  next();
});

module.exports = mongoose.model('ShortUrl', urlSchema);
