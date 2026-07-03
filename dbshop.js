// const mysql = require("mysql2");

// const connection = mysql.createConnection({
//     host: "localhost",
//     user: "root",
//     password: "info12345"
// });

// connection.connect((err) => {
//     if (err) throw err;

//     console.log("Connected");

//     connection.query("CREATE DATABASE shopping1", (err, result) => {
//         if (err) throw err;
//         console.log("Database Created");
//         console.log(result);
//     });

//     connection.end();
// });




// const mysql2 = require('mysql2');

// var connection = mysql2.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: 'info12345',
//     database: 'shopping1',
// });

// connection.connect(function (err){
//     connection.query("select * from product", function (err, result, fields){
//         if (err) throw err;
//         console.log(result);
//     });
// });

// connection.connect(function (err){
//     connection.query("select * from customer", function (err, result, fields){
//         if (err) throw err;
//         console.log(result);
//     });
// });

// connection.connect(function (err){
//     connection.query("delete from product where price=80 ", function (err, result, fields){
//         if (err) throw err;
//         console.log(result);
//     });
// });

// connection.connect(function (err){
//     connection.query("delete from customer where cname='golu'", function (err, result, fields){
//         if (err) throw err;
//         console.log(result);
//     });
// });

// module.exports = connection;


// connection.connect(function (err) {
//     if (err) throw err;

//     connection.query("SELECT * FROM product", function (err, result, fields) {
//         if (err) throw err;
//         console.log(result);

//         connection.query("SELECT * FROM customer", function (err, result, fields) {
//             if (err) throw err;
//             console.log(result);

//             connection.end();
//         });
//     });
// });


// connection.connect(function (err) {
//     if (err) throw err;

//     console.log("Connected");

//     connection.query(
//         "SELECT pname, price FROM product",
//         function (err, result) {
//             if (err) throw err;
//             console.log("Products:");
//             console.log(result);

//             connection.query(
//                 "SELECT cname FROM customer",
//                 function (err, result) {
//                     if (err) throw err;
//                     console.log("Customers:");
//                     console.log(result);

//                     connection.end();
//                 }
//             );
//         }
//     );
// });