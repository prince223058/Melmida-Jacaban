// server.js
import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bodyParser from "body-parser";


const app = express();

// ✅ Middleware setup
app.use(cors());
app.use(bodyParser.json());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// ✅ Connect to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // your MySQL username
  password: "",        // your MySQL password
  database: "cars_db" // your database name
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database!");
  }
});



// 🚗 Fetch all cars
app.get("/cars", (req, res) => {
  db.query("SELECT * FROM cars", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// 🚗 Add car
app.post("/cars", (req, res) => {
  const { model, brand, year, price, photo } = req.body;
  db.query(
    "INSERT INTO cars (model, brand, year, price, photo) VALUES (?, ?, ?, ?, ?)",
    [model, brand, year, price, photo],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ id: result.insertId, model, brand, year, price, photo });
    }
  );
});

// 🚗 Delete car
app.delete("/cars/:id", (req, res) => {
  db.query("DELETE FROM cars WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.sendStatus(200);
  });
});

// 🚗 Update car
app.put("/cars/:id", (req, res) => {
  const { model, brand, year, price, photo } = req.body;
  db.query(
    "UPDATE cars SET model=?, brand=?, year=?, price=?, photo=? WHERE id=?",
    [model, brand, year, price, photo, req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.sendStatus(200);
    }
  );
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));