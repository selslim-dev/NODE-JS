const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

dotenv.config({ path: './config.env' });

const DB = process.env.DATABASE.replace(
  '<db_password>',
  process.env.DATABASE_PASSWORD,
);

const tourSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'A tour must have a name'],
    unique: true,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  price: {
    type: Number,
    required: [true, 'A tour must have a price'],
  },
});

const Tour = mongoose.model('Tour', tourSchema);

const startServer = async () => {
  try {
    await mongoose.connect(DB);
    console.log('DB connection success');
    console.log('Connection state:', mongoose.connection.readyState);

    const testTour = new Tour({
      name: 'The Forest gambler',
      rating: 4.7,
      price: 497,
    });
    const secondTour = new Tour({
      name: 'The Park fucker',
      rating: 4,
      price: 890,
    });

    const doc = await testTour.save();
    const doc2 = await secondTour.save();
    console.log(doc);
    console.log(doc2);

    const port = process.env.PORT || 3000;

    app.listen(port, () => {
      console.log(`app running on port ${port}....`);
    });
  } catch (err) {
    console.error('STARTUP ERROR:', err);
  }
};

startServer();
