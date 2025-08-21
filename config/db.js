// Database connection module for MongoDB using mongoose
// This function centralizes the connection logic and reuses env variables

const mongoose = require('mongoose');

// Connect to MongoDB using the MONGO_URI from environment variables
async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    // Fail early if connection string is missing to avoid silent failures
    throw new Error('Missing MONGO_URI. Please set it in your .env file.');
  }

  // Use mongoose to establish a connection; the returned connection is cached internally by mongoose
  await mongoose.connect(mongoUri, {
    // Options kept minimal for clarity; mongoose v8 sets good defaults
  });

  // Optional log to confirm successful connection
  console.log('✅ Connected to MongoDB');
}

module.exports = {
  connectDatabase,
};


