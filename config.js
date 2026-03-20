// Config module for auto-marketplace-hxap
module.exports = {
  port: process.env.PORT || 3000,
  database: process.env.DATABASE_URL || 'localhost',
  apiKey: process.env.API_KEY
};