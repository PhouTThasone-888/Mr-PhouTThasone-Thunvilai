const sql = require("./db.js");

const bank = function (bank) {
    this.pro_name = product.pro_name;
    this.price = product.price;
    this.cat_id = product.cat_id;
};


bank.getAll = result => {
    sql.query("SELECT * FROM teow", (err, res) => {
        if (err) {
            console.log ("Error: ", err);
            result(null, err);
            return;
        }

        console.log("bnak: ", res);
        result(null, res)
    });
};

module.exports = bank;
