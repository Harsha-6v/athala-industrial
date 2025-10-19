import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Destructure all new fields from the request body
  const { 
    firstName, lastName, email, phone, 
    country, state, city, pincode, 
    category, message 
  } = req.body;

  // Server-side validation
  if (!firstName || !lastName || !email || !phone || !message || !category) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: process.env.SMTP_PORT === '465', // Use true for port 465
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // Create a clean HTML body for the email
  const emailHtml = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2 style="color: #008080;">New Athala Website Enquiry</h2>
      <p>You have received a new message from the contact form.</p>
      <hr>
      <h3 style="color: #333;">Contact Details</h3>
      <table cellpadding="5" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <tr style="background-color: #f4f4f4;">
          <td style="border: 1px solid #ddd; padding: 8px; width: 30%;"><strong>Name</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${firstName} ${lastName}</td>
        </tr>
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Email</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${email}</td>
        </tr>
        <tr style="background-color: #f4f4f4;">
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Phone</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${phone}</td>
        </tr>
      </table>
      
      <h3 style="color: #333; margin-top: 20px;">Location Details</h3>
      <table cellpadding="5" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <tr style="background-color: #f4f4f4;">
          <td style="border: 1px solid #ddd; padding: 8px; width: 30%;"><strong>Address</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${city}, ${state}, ${country} - ${pincode}</td>
        </tr>
      </table>

      <h3 style="color: #333; margin-top: 20px;">Message Details</h3>
      <table cellpadding="5" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <tr style="background-color: #f4f4f4;">
          <td style="border: 1px solid #ddd; padding: 8px; width: 30%;"><strong>Product Category</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${category}</td>
        </tr>
        <tr>
          <td style="border: 1px solid #ddd; padding: 8px;"><strong>Message</strong></td>
          <td style="border: 1px solid #ddd; padding: 8px;">${message}</td>
        </tr>
      </table>
    </div>
  `;

  const mailOptions = {
    from: `"Athala Website" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_RECEIVER,
    subject: `New Enquiry from ${firstName} ${lastName} re: ${category}`,
    html: emailHtml,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to send email' });
  }
}