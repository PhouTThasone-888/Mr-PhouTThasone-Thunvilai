const mysql = require("mysql");
const dbconfig = require("../config/db.config.js");

//create a conection to the database
const conection = mysql.createConnection({
    host: dbconfig.HOST,
    user: dbconfig.USER,
    password:dbconfig.PASSWORD,
    database: dbconfig.DB,
});

//open the mysql conection
conection.connect(error => {
    if (error) throw error;
    console.log("Successfully connected to the database.");
});

module.exports = conection;
