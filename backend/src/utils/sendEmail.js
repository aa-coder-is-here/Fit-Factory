import nodemailer from "nodemailer"
import "dotenv/config"

const sendEmail = async({ to , subject , html }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_EMAIL,
      to,
      subject,
      html,
    }

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);
  } catch (error) {
    console.error(`Error in Sending Mail: ${error.message}`);
  }
}

export default sendEmail