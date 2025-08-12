const crypto = require('crypto');

function generateLicenseKey({ softwareId, userId }) {
  const rand = crypto.randomBytes(12).toString('hex');
  const raw = `${softwareId}:${userId}:${Date.now()}:${rand}`;
  const hash = crypto.createHash('sha256').update(raw).digest('hex').toUpperCase();
  return hash.match(/.{1,5}/g).slice(0,6).join('-');
}

module.exports = { generateLicenseKey };
