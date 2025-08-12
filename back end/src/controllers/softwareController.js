const db = require('../config/db');

async function getAllSoftwares(req, res){
  try{
    const { rows } = await db.query('SELECT id, title, description, price_cents, category, stripe_price_id FROM softwares ORDER BY created_at DESC');
    res.json(rows);
  }catch(err){
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
}

async function getSoftwareById(req, res){
  const id = req.params.id;
  try{
    const { rows } = await db.query('SELECT * FROM softwares WHERE id=$1', [id]);
    if(rows.length === 0) return res.status(404).json({error: 'not found'});
    res.json(rows[0]);
  }catch(e){
    console.error(e);
    res.status(500).json({ error: 'db error' });
  }
}

module.exports = { getAllSoftwares, getSoftwareById };
