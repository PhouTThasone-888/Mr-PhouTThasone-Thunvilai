const category = require("../models/category.model.js");

exports.findAll = (req, res) => {
    category.getAll((err, data) => {
        if (err)
            res.satatus(500).send({
                message: err.message || "Error fetch category"
            });
        else res.send(data);
    });
};


// Controller method to create a new category
exports.create = (req, res) => {
    console.log(req.body)
    // Validate request
    if (!req.body.cat_name || !req.body.category_id) {
    res.status(400).send({ message: "Product name, price, and category ID cannot be empty!" });
    return;
    }
    // Create a product object
    const newcategory = new category ({
        cat_name: req.body.cat_name,
        is_deleted: req.body.is_deleted,
        created_date: req.body.category_id,
        updated_date: req.body.updated_date,
    });
    // Save the product in the database
    category.create(newcategory, (error, data) => {
        if (error) {
            res.status(500).send({ message: error.message || "Some error occurred while creating the product." });
        } else {
            res.status(201).send(data);
        }
    });
};

// Controller method to update a product
exports.update =  (req, res) => {
    // Validate request
    if (!req.body) {
        res.status(400).send({ message: "Data to update cannot be empty!" });
        return;
    }
    // Update the product in the database
    category.updateById(req.params.id, req.body, (error, data) => {
        if (error) {
            if (error.kind === "not_found") {
                res.status(404).send({ message: `Product with id ${ req.params.id } not found.` });
            } else {
                res.status(500).send({ message: `Error updating product with id ${ req.params.id }` });
            }
        } else {
            res.send(data);
        }
    });
};


// Controller method to delete a product
exports.delete = (req, res) => {
    // Delete the product from the database
    category.remove(req.params.id, (error, data) => {
        if (error) {
            if (error.kind === "not_found") {
                res.status(404).send({ message: `Product with id ${req.params.id} not found.`});
            } else {
                res.status(500).send({ message: `Could not delete product with id ${ req.params.id }` });
            }
        } else {
            res.send({ message: "Product was deleted successfully!" });
        }
    });
};