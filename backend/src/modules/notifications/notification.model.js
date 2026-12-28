const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, required: true },
    message: { type: String, required: true },
    readAt: Date,
    key: { type: String, index: { unique: true, sparse: true } },
  },
  { timestamps: true }
);

module.exports = { Notification: mongoose.model('Notification', notificationSchema) };
