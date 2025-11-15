const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Set EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Public folder for css/js
app.use(express.static(path.join(__dirname, "public")));

// Model
const Inquiry = require("./models/inquiry");

// Home Route (Frontend)
app.get("/", (req, res) => {
  res.render("index");
});
//submit route
app.post("/submit", (req, res) => {
  res.render("submit");
});

// API Route (Backend)
app.post("/api/inquiry", async (req, res) => {
  try {
    const { name, email, phone, inquiry } = req.body;

    const newInquiry = new Inquiry({ name, email, phone, inquiry });
    await newInquiry.save();

    res.json({ success: true, message: "Inquiry Submitted Successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Connect DB + Start Server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.log(err));
