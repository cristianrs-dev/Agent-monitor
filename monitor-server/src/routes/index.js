const express = require('express');
const router = express.Router();

const heartbeatController = require('../controllers/heartbeatController');

router.get('/', (req, res) => {
    res.json({
        status: 'Monitor Server Online'
    });
});


router.post('/heartbeat', heartbeatController.receive);

// Rota que o front-end irá consumir
//router.get('/panels', heartbeatController.list);
router.get('/panels', (req,res)=>{

    const dashboard = require('../dashboard/dashboardService');

    res.json(dashboard.getAll());

});

module.exports = router;