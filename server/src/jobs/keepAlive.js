const axios = require('axios');
const mongoose = require('mongoose');
const logger = require('../config/logger');

/**
 * Lightweight MongoDB read + ping so Atlas registers real database activity
 * (reducing the risk of free-tier M0 clusters pausing for inactivity).
 */
const pingDatabase = async () => {
  if (mongoose.connection.readyState !== 1) {
    logger.debug('DB keep-alive skipped: MongoDB is not connected.');
    return;
  }

  await mongoose.connection.db.admin().ping();
  await mongoose.connection.db.collection('stocks').findOne({}, { projection: { _id: 1 } });
  logger.debug('MongoDB keep-alive ping completed.');
};

/**
 * Keeps both the backend host (Render free tier sleeps after 15m idle) and
 * MongoDB Atlas active while the server process is running.
 */
const keepAlive = async () => {
  try {
    await pingDatabase();
  } catch (err) {
    logger.error(`MongoDB keep-alive failed: ${err.message}`);
  }

  const rawUrl = process.env.RENDER_EXTERNAL_URL;
  if (!rawUrl) {
    logger.debug('Keep-alive HTTP ping skipped: RENDER_EXTERNAL_URL is not set.');
    return;
  }

  try {
    const healthUrl = `${rawUrl.replace(/\/+$/, '')}/health`;
    await axios.get(healthUrl, { timeout: 10000 });
    logger.debug(`Keep-alive ping sent to ${healthUrl}`);
  } catch (err) {
    logger.error(`Keep-alive ping failed: ${err.message}`);
  }
};

module.exports = keepAlive;
module.exports.pingDatabase = pingDatabase;
