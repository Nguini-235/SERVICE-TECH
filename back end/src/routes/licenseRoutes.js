const express = require('express');
const router = express.Router();
const { createLicense } = require('../controllers/licenseController');

router.post('/', createLicense);

module.exports = router;
