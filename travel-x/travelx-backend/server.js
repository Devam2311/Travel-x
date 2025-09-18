require('dotenv').config();
const express   = require('express');
const mongoose  = require('mongoose');
const cors      = require('cors');

const authRoutes    = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();


app.use(cors());
app.use(express.json());
app.use(express.static('public'));    


app.use('/api', authRoutes);
app.use('/api', bookingRoutes);


mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`Server running on http://localhost:${process.env.PORT}`));
  })
  .catch(err => console.error('MongoDB connection error:', err));
