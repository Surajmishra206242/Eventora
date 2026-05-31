const nodemailer = require("nodemailer");
require("dotenv").config();


// CREATE TRANSPORTER
const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }

});


// SEND EMAIL FUNCTION
const sendEmail = async (to, subject, htmlContent) => {

    try {

        const mailOptions = {

            from: `"Eventora" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html: htmlContent

        };

        await transporter.sendMail(mailOptions);

        console.log("Email sent successfully");

    } catch (error) {

        console.log("Email error:", error.message);
    }

};

module.exports = sendEmail;