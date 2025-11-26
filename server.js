const express = require("express");
const bodyParser = require("body-parser");
const bank = require("./app/models/bank.model");

const app = express();

app.use(bodyParser.json());

// app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({message: "welcom to bezkeder application."});
});


// app.post("/aa", (req, res) => {
//     console.log(req.body)
//     res.json({body:req.body})
// }) 

//category
require("./app/routes/category.route.js")(app)

//product
// require("./app/routes/product.route.js")(app);

//bank
// require("./app/routes/bank.routes.js")(app)

// set port, listen for requests
app.listen(3000, () => {
    console.log("server is running on port 3000.")
});


