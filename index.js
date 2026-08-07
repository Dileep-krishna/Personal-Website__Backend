require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

require("./connection");

const Portfolio = express();

Portfolio.use(cors());
Portfolio.use(express.json());
Portfolio.use(express.urlencoded({ extended: true }));

// Ensure upload folder exists
const uploadPath = path.join(__dirname, "imguploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

// Static files
Portfolio.use("/imguploads", express.static(uploadPath));

// Routes
const skillRoutes = require("./router");
Portfolio.use("/api/skills", skillRoutes);
Portfolio.use(require("./router"));

Portfolio.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

const PORT = process.env.PORT || 3000;

Portfolio.listen(PORT, () => {
  console.log(`🚀 Portfolio server running at ${PORT}`);
});
