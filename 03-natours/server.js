const mongoose = require('mongoose');
const app = require('./app');
const port = 3000;

dotenv.config({ path: './config.env' });
const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD,
);
mongoose.connect('');

app.listen(port, () => {
  console.log(`app running on port ${port}....`);
});
