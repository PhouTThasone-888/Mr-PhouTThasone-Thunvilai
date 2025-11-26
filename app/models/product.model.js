const { response } = require("express");
const sql = require("./db.js");


//constructor
const product = function (product) {
    this.product_name = product.product_name;
    this.price = product.price;
    this.category_id = product.category_id;
};


//fetch all data
product.getAll = result => {
    sql.query("SELECT * FROM products", (err, res) => {
        if (err) {
            console.log ("Error: ", err);
            result(null, err);
            return;
        }

        console.log("Product: ", res);
        result(null, res)
    });
};

product.create = (newproduct, result) => {
    console.log(newproduct)
    sql.query(" INSERT INTO products SET ?", newproduct, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        result(null, { id: response.insertId, ...newproduct });
    });
};

product.updateById = (id, updatedproduct, result) => {
    sql.query("UPDATE products SET ? where ID = ?", [updatedproduct,id], (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        if (response.affectedRows == 0) {
            //product not found with the specified id
            result({ kind: "not_foud"}, null);
            return;
        }
        result(null, { id: id, ...updatedproduct });
    })
};

product.remove = (id, result) => {
    sql.query("DELETE FROM products WHERE id = ?", (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }

        if (response.affectedRows == 0) {
            //Product not found with the specified id
            result({ kind: "not_found" }, null);
            return;
        }

        result(null, response);
    });
};

module.exports = product;
