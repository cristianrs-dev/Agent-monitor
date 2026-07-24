const heartbeatService = require('../services/heartbeatService');

async function receive(req, res) {

    const status = req.body;

    heartbeatService.process(status);

    res.status(200).json({
        success: true
    });

}

module.exports = {
    receive
};