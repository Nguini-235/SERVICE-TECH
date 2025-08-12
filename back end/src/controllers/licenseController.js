const db = require('../config/db');
const { generateLicenseKey } = require('../services/licenseService');

async function createLicense(req, res){
  try{
    const { software_id, user_id, expires_at } = req.body;
    const key = generateLicenseKey({ softwareId: software_id, userId: user_id });
    const { rows } = await db.query(
      `INSERT INTO licenses(id, software_id, user_id, key, expires_at, metadata, created_at)
       VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, now()) RETURNING *`,
      [software_id, user_id, key, expires_at || null, JSON.stringify({ issued_by: 'system' })]
    );
    res.status(201).json(rows[0]);
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'db error' });
  }
}

module.exports = { createLicense };
