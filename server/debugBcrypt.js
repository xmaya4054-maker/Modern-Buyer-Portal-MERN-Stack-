const bcrypt = require('bcryptjs');

const testBcrypt = async () => {
  try {
    console.log('Testing bcryptjs...');
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash('password123', salt);
    console.log('Hash generated:', hash);
    const match = await bcrypt.compare('password123', hash);
    console.log('Match result:', match);
    process.exit(0);
  } catch (err) {
    console.error('Bcrypt Failure:', err);
    process.exit(1);
  }
};

testBcrypt();
