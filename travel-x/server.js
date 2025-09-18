const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/registerDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB error:'));
db.once('open', () => console.log('MongoDB connected'));

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
});
const User = mongoose.model('User', userSchema);

app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const newUser = new User({ email, password });
  await newUser.save();
  res.send('User registered');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

//hotel booking//

const bookingSchema = new mongoose.Schema({
  email: String,
  package: String,
  date: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);

app.post('/book', async (req, res) => {
  const { email, package } = req.body;

  const newBooking = new Booking({ email, package });
  await newBooking.save();

  res.send('✅ Booking saved successfully!');
});
const bookingSchema = new mongoose.Schema({
  email: String,
  package: String,
  date: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);

app.post('/book', async (req, res) => {
  const { email, package } = req.body;

  const newBooking = new Booking({ email, package });
  await newBooking.save();

  res.send('✅ Booking saved successfully!');
});
