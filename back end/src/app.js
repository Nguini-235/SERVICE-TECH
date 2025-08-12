const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const softwareRoutes = require('./routes/softwareRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const licenseRoutes = require('./routes/licenseRoutes');

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(bodyParser.json());

// routes
app.use('/api/softwares', softwareRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/licenses', licenseRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

module.exports = app;
