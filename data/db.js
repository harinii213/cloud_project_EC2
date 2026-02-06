const mysql = require("mysql2");

const createConnection = mysql.createConnection({
  host: "database-1.ctgke2wumzny.eu-north-1.rds.amazonaws.com",
  user: "admin",
  password: "Hariniselva2103",
  database: "demo_kec",
});

createConnection.connect((err) => {
  if (err) {
    console.error("Error connecting to database:", err);
  } else {
    console.log("Connected to Database");
  }
});

module.exports = createConnection;
