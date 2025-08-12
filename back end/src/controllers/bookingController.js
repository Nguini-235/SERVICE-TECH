const db = require('../config/db');
const { createEventOnGoogleCalendar } = require('../services/googleCalendarService');

async function createBooking(req, res){
  const { freelancer_id, client_id, start_ts, end_ts } = req.body;
  try{
    const result = await db.query(
      `INSERT INTO bookings(freelancer_id, client_id, start_ts, end_ts, status) VALUES($1,$2,$3,$4,'pending') RETURNING *`,
      [freelancer_id, client_id || null, start_ts, end_ts]
    );
    const booking = result.rows[0];

    // Optionally trigger Google Calendar creation (if freelancer stored refresh token)
    // await createEventOnGoogleCalendar(...)

    res.status(201).json(booking);
  }catch(err){
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
}

module.exports = { createBooking };
