const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function updateUser() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://kartikeyvishwakarma28_db_user:q9ZTn07th4w4chnm@cluster3.slnzeiq.mongodb.net/?appName=Cluster3');
    console.log('Connected to MongoDB');

    // Delete all existing users
    await User.deleteMany({});
    console.log('Deleted all existing users');

    // Create new user with updated credentials
    const newUser = new User({
      name: 'User',
      email: 'ayodhyashg04@gmail.com',
      password: 'shgayodhya',
      role: 'user'
    });

    await newUser.save();
    console.log('Created new user with updated credentials');

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Error:', error);
  }
}

updateUser(); 
