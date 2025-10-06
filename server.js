// server.js
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Custom logger middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Routes
app.get("/", (req, res) => {
  res.send("ciran API is Running....");
});

// Import Item model
const Item = require("./models/Item");

// POST /items → Add new item
app.post("/items", async (req, res) => {
  try {
    const { name, quantity, price } = req.body;
    const newItem = new Item({ name, quantity, price });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /items → List all items
app.get("/items", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 404 middleware
app.use((req, res) => {
  res.status(404).json({ error: " found not the error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on..... http://localhost:${PORT}`);
});
