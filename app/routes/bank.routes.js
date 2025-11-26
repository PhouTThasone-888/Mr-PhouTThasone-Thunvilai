module.exports = app => {
    const bank = require("../controllers/bank.controllers.js");

    app.get("/thebank", bank.findAll);
}