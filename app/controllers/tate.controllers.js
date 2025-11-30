// const product = require("../models/product.model.js"); //ນຳເຂົ້າໂມດູລໂມເດລຂອງສິນຄ້າເອີ້ນໃຊ້ຟັງຊັນຈາກmodelໃຫ້ເຂົ້າຮອດຖານຂໍ້ມູນ

// exports.findAll = (req, res) => { ປະກາດຟັງຊັນfindAllໃຫ້ເອີ້ນໃຊ້ງານຈາກບ່ອນອື່ນເຊັ່ນrouteຮັບreq & res
//     product.getAll((err, data) => {  ເອີ້ນmethodດືງສິນຄ້າທັງຫມົດ
//         if (error)  ຖ້າຫາກerror
//             res.satatus(500).send({ ສະຖານະຈະສະແດງ500
//                 message: err.message || "Error fetch product" ແລ້ວສະແດງຂໍ້ຄວາມError fetch product
//             });
//         else res.send(data); ຖ້າບໍ່error ລາຍການສິນຄ້ທັງຫມົດ ກັບໄປclient
//     });
// };


// // Controller method to create a new product
// exports.create = (req, res) => {  ປະກາດຟັງຊັ່ນສ້າງສິນຄ້າໃຫມ່
//     // Validate request
//     if (Ireq.body.pro_name || Ireq.body.price || Ireq.body.cat_id) { ກວດເບິ່ງຜູ້ໃຊ້ສົ່ງຂໍ້ມູນຄົບກ່ອນ
//     }
//     res.status(400).send({ message: "Product name, price, and category ID cannot be empty!" }); ສະແດງສະຖານະ400 ຖ້າຂໍ້ມູນບໍ່ຄົບ
//     return;
//     // Create a product object
//     const newProduct = new Product ({ ສ້າງລາຍການໃຫມ່
//         pro_name: req.body.pro_name,
//         price: req.body.price,
//         cat_id: req.body.cat_id
//     });
//     // Save the product in the database
//     Product.create(newProduct, (error, data) => { ເອີ້ນmodelເພື່ອເກັບຂໍ້ມູນໃຫມ່
//         if (error) {
//             res.status(500).send({ message: error.message || "Some error occurred while creating the product." });ຖ້າສົ່ງບໍ່ສຳເລັດໃຫ້ສະແດງ500
//         } else {
//             res.status(201).send(data);  ຖ້າສຳເລັດໃຫ້ສະແດງ201
//         }
//     });
// };

// // Controller method to update a product
// exports.update =  (req, res) => {
//     // Validate request
//     if (!req.body) {
//         res.status(400).send({ message: "Data to update cannot be empty!" });
//         return;
//     }
//     // Update the product in the database
//     Product.updateById(req.params.id, req.body, (error, data) => {
//         if (error) {
//             if (error.kind === "not_found") {
//                 res.status(404).send({ message: Product with id ${ req.params.id } not found. });
//             } else {
//                 res.status(500).send({ message: Error updating product with id ${ req.params.id } });
//             }
//         } else {
//             res.send(data);
//         }
//     });
// };


// // Controller method to delete a product
// exports.delete = (req, res) => {
//     // Delete the product from the database
//     Product.remove(req.params.id, (error, data) => {
//         if (error) {
//             if (error.kind === "not_found") {
//                 res.status(404).send({ message: `Product with id ${req.params.id} not found.`});
//             } else {
//                 res.status(500).send({ message: Could not delete product with id ${ req.params.id } });
//             }
//         } else {
//             res.send({ message: "Product was deleted successfully!" });
//         }
//     });
// };