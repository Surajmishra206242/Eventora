const express = require("express");
const router = express.Router();

const User = require("../models/User");
const bcrypt = require("bcryptjs");


// REGISTER PAGE
router.get("/register", (req, res) => {

    res.render("register");

});


// LOGIN PAGE
router.get("/login", (req, res) => {

    res.render("login");

});


// REGISTER USER
router.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // CHECK EXISTING USER
        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.send("User already exists");

        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // CREATE USER
        const newUser = await User.create({

            name,
            email,
            password: hashedPassword

        });

        // SAVE SESSION
        req.session.user = newUser;

        res.redirect("/");

    } catch (err) {

        console.log(err);

        res.send("Error registering user");

    }

});


// LOGIN USER
router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        // FIND USER
        const user = await User.findOne({ email });

        if (!user) {

            return res.send("Invalid Email");

        }

        // CHECK PASSWORD
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.send("Invalid Password");

        }

        // SAVE SESSION
        req.session.user = user;

        res.redirect("/");

    } catch (err) {

        console.log(err);

        res.send("Login Failed");

    }

});


// LOGOUT
router.get("/logout", (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

});


module.exports = router;