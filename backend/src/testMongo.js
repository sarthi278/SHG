require('dotenv').config();
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('No MONGODB_URI found in environment');
  process.exit(1);
}

console.log('Attempting to connect to MongoDB...');

mongoose.connect(uri, { connectTimeoutMS: 10000 })
  .then(() => {
    console.log('Test script: Connected to MongoDB successfully');
    return mongoose.disconnect();
  })
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Test script: MongoDB connection error:');
    console.error(err && err.message ? err.message : err);
    process.exit(2);
  });
