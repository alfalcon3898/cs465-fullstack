const mongoose = require('./db');
const Trip = mongoose.model('trips');
const tripsData = require('../../data/trips.json');

const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(tripsData);
  console.log('Trips database seeded');
  mongoose.connection.close();
};

seedDB();
