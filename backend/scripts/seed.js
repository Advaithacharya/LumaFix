const mongoose = require('mongoose');
require('dotenv').config();
const connectDB = require('../src/config/db');
const { seed } = require('../src/scripts/seedData');

(async () => {
  await connectDB();
  const result = await seed();
  console.log('Seed complete', result);
  await mongoose.disconnect();
  process.exit(0);
})();
