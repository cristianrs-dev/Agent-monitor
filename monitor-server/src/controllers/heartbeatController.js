const heartbeatService = require('../services/heartbeatService');

async function receive(req, res) {

    const status = req.body;

    heartbeatService.process(status);

    res.status(200).json({
        success: true
    });

}

async function list(req, res) {

    const panels = heartbeatService.list();

    res.status(200).json(panels);

}

module.exports = {
    receive,
    list
};