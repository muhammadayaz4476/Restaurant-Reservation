const nodemailer = require("nodemailer");

const createTransporter = () => {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE || "false") === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  return nodemailer.createTransport({
    streamTransport: true,
    newline: "unix",
    buffer: true,
  });
};

const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransporter();

  const info = await transporter.sendMail({
    from: process.env.MAIL_FROM || "no-reply@restaurant.com",
    to,
    subject,
    html,
  });

  if (info.message) {
    console.log("Email preview:\n", info.message.toString());
  }

  return info;
};

module.exports = sendEmail;