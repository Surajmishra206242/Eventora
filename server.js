const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
require("dotenv").config();

const app = express();

// ROUTES
const eventRoutes = require("./routes/eventRoutes");
const authRoutes = require("./routes/authRoute");

// MIDDLEWARE
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// VIEW ENGINE
app.set("view engine", "ejs");

// DATABASE CONNECTION
mongoose
  .connect("mongodb://127.0.0.1:27017/eventBookingDB")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });

// SESSION
app.use(
  session({
    secret: process.env.SESSION_SECRET || "eventsecret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

// GLOBAL USER
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// ROUTES
app.use(authRoutes);
app.use(eventRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
  res.render("index");
});

// SERVER
const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});