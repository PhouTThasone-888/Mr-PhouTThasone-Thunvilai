const bank = require ("../models/bank.model.js");

exports.findAll = (req, res) => {
    bank.getAll ((err, data) => {
        if (err)
            res.satatus(500).send ({
                message:err.message || "Error fetch product"
            });
        else res.send(data);
    });
};