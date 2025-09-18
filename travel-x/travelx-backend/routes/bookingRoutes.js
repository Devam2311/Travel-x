const router        = require('express').Router();
const auth          = require('../middleware/auth');
const HotelBooking  = require('../models/HotelBooking');
const AgentBooking  = require('../models/AgentBooking');

router.post('/hotel-bookings', auth, async (req, res) => {
  try {
    const booking = await HotelBooking.create({ ...req.body, user: req.user });
    res.status(201).json(booking);
  } catch (err) { res.status(400).json({ message: err.message }); }
});


router.post('/agent-bookings', auth, async (req, res) => {
  try {
    const booking = await AgentBooking.create({ ...req.body, user: req.user });
    res.status(201).json(booking);
  } catch (err) { res.status(400).json({ message: err.message }); }
});

module.exports = router;