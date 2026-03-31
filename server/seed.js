const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Property = require('./models/Property');

dotenv.config();

const properties = [
  { name: 'Azure Skyline Villa', price: '450,000', location: 'Malibu, California', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80', description: 'Experience luxury at its finest with breathtaking ocean views and modern architecture.' },
  { name: 'Emerald Forest Retreat', price: '325,000', location: 'Portland, Oregon', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', description: 'A serene escape nestled in the heart of the Pacific Northwest forests.' },
  { name: 'Golden Sands Mansion', price: '1,200,000', location: 'Miami, Florida', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80', description: 'Opulence meets the beach in this stunning Miami estate with private access to Golden Sands.' },
  { name: 'Silver Peak Chalet', price: '275,000', location: 'Aspen, Colorado', image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80', description: 'The ultimate winter getaway with premium ski-in/ski-out access and rustic charm.' },
  { name: 'Crimson Adobe Estate', price: '195,000', location: 'Santa Fe, New Mexico', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80', description: 'Traditional southwestern aesthetics combined with modern eco-friendly living.' },
  { name: 'The Glass Pavilion', price: '890,000', location: 'Austin, Texas', image: 'https://images.unsplash.com/photo-1449156001533-cb39c1defda1?auto=format&fit=crop&w=800&q=80', description: 'A masterpiece of contemporary design, blending indoor and outdoor spaces seamlessly.' },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // 1. Clear existing properties
    await Property.deleteMany({});
    console.log('Cleared existing properties.');

    // 2. Create properties
    await Property.insertMany(properties);
    console.log('Seed properties created.');

    // 3. Create Admin User if not exists
    const adminExists = await User.findOne({ email: 'admin@gmail.com' });
    if (!adminExists) {
      await User.create({
        email: 'admin@gmail.com',
        password: 'password123',
        role: 'admin'
      });
      console.log('Admin user created (admin@gmail.com / password123)');
    } else {
      adminExists.role = 'admin';
      await adminExists.save();
      console.log('Admin user updated.');
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error during seeding: ${error.message}`);
    process.exit(1);
  }
};

seedData();
