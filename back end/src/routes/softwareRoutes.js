const express = require('express');
const router = express.Router();
const { getAllSoftwares, getSoftwareById } = require('../controllers/softwareController');

router.get('/', getAllSoftwares);
router.get('/:id', getSoftwareById);

module.exports = router;
