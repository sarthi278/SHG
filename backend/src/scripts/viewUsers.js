const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

async function viewUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://kartikeyvishwakarma28_db_user:q9ZTn07th4w4chnm@cluster3.slnzeiq.mongodb.net/?appName=Cluster3');
    console.log('Connected to MongoDB');

    const users = await User.find();
    console.log('\nUsers in database:');
    console.log('------------------');
    users.forEach(user => {
      console.log(`Name: ${user.name}`);
      console.log(`Email: ${user.email}`);
      console.log(`Role: ${user.role}`);
      console.log('------------------');
    });

    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  } catch (error) {
    console.error('Error:', error);
  }
}

viewUsers(); 
