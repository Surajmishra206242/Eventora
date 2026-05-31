const bcrypt = require("bcryptjs");

const User = require("../models/User");


// REGISTER USER
exports.registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // CHECK USER
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("User already exists");
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // CREATE USER
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // SESSION
        req.session.user = user;

        res.redirect("/");

    } catch (error) {

        console.log(error);

    }

};



// LOGIN USER
exports.loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        // FIND USER
        const user = await User.findOne({ email });

        if (!user) {
            return res.send("User not found");
        }

        // CHECK PASSWORD
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.send("Invalid Credentials");
        }

        // SAVE SESSION
        req.session.user = user;

        res.redirect("/");

    } catch (error) {

        console.log(error);

    }

};



// LOGOUT USER
exports.logoutUser = (req, res) => {

    req.session.destroy(() => {

        res.redirect("/login");

    });

};