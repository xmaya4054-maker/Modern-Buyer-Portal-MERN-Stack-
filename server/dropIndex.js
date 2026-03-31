const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const dropUsernameIndex = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    
    const db = mongoose.connection.db;
    const collection = db.collection('users');
    
    // Check current indexes
    const indexes = await collection.indexes();
    console.log('Current indexes:', indexes.map(i => i.name));
    
    if (indexes.find(i => i.name === 'username_1')) {
      await collection.dropIndex('username_1');
      console.log('Successfully dropped unique "username_1" index');
    } else {
      console.log('"username_1" index not found');
    }
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
};

dropUsernameIndex();
