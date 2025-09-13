const express = require('express');
const mysql = require('mysql2');
const app = express();

const db = mysql.createConnection({
  host: 'db',
  user: 'root',
  password: 'wrongpassword', // ❌ ERROR
  database: 'appdb'
});

db.connect(err => {
  if (err) console.error("DB connection failed:", err);
  else console.log("DB connected!");
});

app.get('/', (req, res) => {
  res.send("Backend API is working!");
});

app.listen(3000, () => console.log("Backend running on port 3000"));
