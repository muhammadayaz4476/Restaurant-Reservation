const createMailTransporter = require("../config/mail");

const sendEmail = async ({ to, subject, html }) => {
  const transporter = createMailTransporter();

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

module.exports = { sendEmail };
