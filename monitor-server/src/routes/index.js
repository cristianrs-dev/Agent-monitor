const express = require('express');
const router = express.Router();

const heartbeatController = require('../controllers/heartbeatController');

router.get('/', (req, res) => {
    res.json({
        status: 'Monitor Server Online'
    });
});

router.post('/heartbeat', heartbeatController.receive);

module.exports = router;