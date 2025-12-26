const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "user_db",
});
db.connect((err) => {
  if (err) {
    console.log("sorry connection failed", { message: err.message });
    return;
  }
  console.log("db connected bro congress!");
});

module.exports = db;
