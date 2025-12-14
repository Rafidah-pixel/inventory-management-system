const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// READ
app.get("/api/items", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM items");
  res.json(rows);
});

// CREATE
app.post("/api/items", async (req, res) => {
  const { item_code, item_name, stock, price } = req.body;

  await db.query(
    "INSERT INTO items VALUES (?, ?, ?, ?)",
    [item_code, item_name, stock, price]
  );

  res.sendStatus(201);
});

// UPDATE
app.put("/api/items/:item_code", async (req, res) => {
  const { item_name, stock, price } = req.body;
  const { item_code } = req.params;

  await db.query(
    "UPDATE items SET item_name=?, stock=?, price=? WHERE item_code=?",
    [item_name, stock, price, item_code]
  );

  res.sendStatus(200);
});

// DELETE
app.delete("/api/items/:item_code", async (req, res) => {
  await db.query(
    "DELETE FROM items WHERE item_code=?",
    [req.params.item_code]
  );
  res.sendStatus(200);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
