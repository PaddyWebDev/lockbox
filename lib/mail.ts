import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail", // or "smtp", "hotmail", etc.
  auth: {
    user: process.env.EMAIL, // your email
    pass: process.env.PASSWORD, // app password (not regular password if Gmail)
  },
});



export default transporter;
