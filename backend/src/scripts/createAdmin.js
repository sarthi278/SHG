const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const createAdminUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://kartikeyvishwakarma28_db_user:q9ZTn07th4w4chnm@cluster3.slnzeiq.mongodb.net/?appName=Cluster3');
    console.log('Connected to MongoDB');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ email: 'CDOayodhya@gmail.com' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    // Create new admin user
    const adminUser = new User({
      name: 'CDO Office',
      email: 'CDOayodhya@gmail.com',
      password: 'CDOOFFICE',
      role: 'admin',
      company: 'Ayodhya SHG Management',
      phone: '7311137098',
      address: {
        street: 'N/A',
        city: 'Ayodhya',
        state: 'Uttar Pradesh',
        zipCode: '224001',
        country: 'India'
      }
    });

    await adminUser.save();
    console.log('Admin user created successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
};

createAdminUser(); 
