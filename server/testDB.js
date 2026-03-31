const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const checkUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
    const users = await User.find({});
    console.log(`Current users in DB: ${users.length}`);
    users.forEach(u => console.log(`- ${u.email}`));
    process.exit(0);
  } catch (err) {
    console.error(`Error connecting to DB: ${err.message}`);
    process.exit(1);
  }
};

checkUsers();
