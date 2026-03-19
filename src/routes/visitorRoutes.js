const express = require('express');
const { ping, getCount } = require('../controllers/visitorController');

const router = express.Router();

router.post('/ping', ping);
router.get('/', getCount);

module.exports = router;
