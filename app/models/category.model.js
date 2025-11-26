const { response } = require("express");
const sql = require("./db.js");


//constructor
const category = function (category) {
    this.cat_name = category.cat_name;
    this.is_deleted = category.is_deleted;
    this.created_date = category.created_date;
    this.updated_date = category.updated_date;
};


//fetch all data
category.getAll = result => {
    sql.query("SELECT * FROM mrbank", (err, res) => {
        if (err) {
            console.log ("Error: ", err);
            result(null, err);
            return;
        }

        console.log("category: ", res);
        result(null, res)
    });
};

category.create = (newcategory, result) => {
    console.log(newcategory)
    sql.query(" INSERT INTO mrbank SET ?", newcategory, (error, response) => {
        if (error) {
            console.error(error);
            result(error, null);
            return;
        }
        result(null, { id: response.insertId, ...newcategory });
    });
};

category.updateById = (id, updatecategory, result) => {
    sql.query("UPDATE mrbank SET ? where ID = ?", [updatecategory,id], (error, response) => {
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
        result(null, { id: id, ...updatedcategory });
    })
};

category.remove = (id, result) => {
    sql.query("DELETE FROM mrbank WHERE id = ?", (error, response) => {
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

module.exports = category;
