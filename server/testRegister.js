const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const testUser = {
  email: 'test@example.com',
  password: 'password123'
};

const runTest = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB');
    
    // Clean up if the user already exists
    await User.deleteMany({ email: testUser.email });
    console.log('Cleared existing test users');

    const user = await User.create(testUser);
    console.log('User created successfully');
    process.exit(0);
  } catch (err) {
    console.error('Registration Failed:');
    console.error(err);
    process.exit(1);
  }
};

runTest();
