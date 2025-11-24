import nodemailer from 'nodemailer';
import validator from 'validator';
import { isValidPhoneNumber } from 'libphonenumber-js';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '1mb',
    },
  },
};


const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: { 
    user: process.env.SMTP_USER, 
    pass: process.env.SMTP_PASS 
  },
});

const escapeHtml = (unsafe) => {
  if (typeof unsafe !== 'string') return unsafe;
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

const rateLimitMap = new Map();

const rateLimiter = (ip) => {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 3; // Max 3 emails per minute per IP

  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, []);
  }

  const timestamps = rateLimitMap.get(ip);
  // Filter out timestamps older than the window
  const validTimestamps = timestamps.filter(ts => now - ts < windowMs);
  
  if (validTimestamps.length >= maxRequests) {
    return false; // Rate limit exceeded
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return true;
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // --- RATE LIMIT CHECK ---
  // Get IP (handles Vercel/proxies)
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  if (!rateLimiter(ip)) {
      return res.status(429).json({ message: 'Too many requests. Please try again later.' });
  }

  // Environment Check (Fail fast before heavy logic)
  if (!process.env.SMTP_USER || !process.env.SMTP_RECEIVER) {
    return res.status(500).json({ message: 'Server configuration error.' });
  }

  const data = req.body;

  // --- VALIDATION ---
  const sanitizedData = {
    type: escapeHtml(data.type),
    name: escapeHtml(data.name),
    email: escapeHtml(data.email),
    phone: escapeHtml(data.phone),
    company: escapeHtml(data.company),
    gst: escapeHtml(data.gst),
    category: escapeHtml(data.category),
    product: escapeHtml(data.product),
    message: escapeHtml(data.message),
    invoiceNo: escapeHtml(data.invoiceNo),
    businessName: escapeHtml(data.businessName),
    businessType: escapeHtml(data.businessType),
    space: escapeHtml(data.space),
    turnover: escapeHtml(data.turnover),
    address: escapeHtml(data.address),
    city: escapeHtml(data.city),
    state: escapeHtml(data.state),
    pincode: escapeHtml(data.pincode),
  };

  if (!sanitizedData.name || !sanitizedData.email || !sanitizedData.phone) {
    return res.status(400).json({ message: 'Missing required fields.' });
  }

  if (!validator.isEmail(sanitizedData.email)) {
    return res.status(400).json({ message: 'Invalid email address.' });
  }

  if (!isValidPhoneNumber(sanitizedData.phone, 'IN')) {
    const simpleIndMobile = /^[6-9]\d{9}$/;
    const cleanPhone = sanitizedData.phone.replace(/\D/g, '').slice(-10);
    if (!simpleIndMobile.test(cleanPhone)) {
       return res.status(400).json({ message: 'Invalid phone number.' });
    }
  }

  if (sanitizedData.pincode && !validator.isPostalCode(sanitizedData.pincode, 'IN')) {
    return res.status(400).json({ message: 'Invalid Pincode.' });
  }

  if (data.products && Array.isArray(data.products) && data.products.length > 10) {
    return res.status(400).json({ message: 'Too many products.' });
  }

  // --- HTML GENERATION ---
  const generateProductTable = (items, isCustom) => {
    if (!items || items.length === 0) return '';
    return `
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px;">
        <tr style="background: #f3f4f6;">
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Category</th>
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Product</th>
          <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Qty</th>
          ${isCustom ? '<th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Custom Specs</th>' : ''}
        </tr>
        ${items.map(item => `
          <tr>
            <td style="border: 1px solid #ddd; padding: 8px;">${escapeHtml(item.category)}</td>
            <td style="border: 1px solid #ddd; padding: 8px;">${escapeHtml(item.product)}</td>
            <td style="border: 1px solid #ddd; padding: 8px;">${escapeHtml(item.quantity)}</td>
            ${isCustom ? `<td style="border: 1px solid #ddd; padding: 8px;">${escapeHtml(item.specs) || '-'}</td>` : ''}
          </tr>
        `).join('')}
      </table>
    `;
  };

  let detailsHtml = '';
  const { type } = sanitizedData;

  if (type === 'bulk' || type === 'custom') {
    detailsHtml = `
      <h3>Order Details</h3>
      <p><strong>Company:</strong> ${sanitizedData.company}</p>
      <p><strong>GST:</strong> ${sanitizedData.gst || 'N/A'}</p>
      <p><strong>Address:</strong> ${sanitizedData.address}, ${sanitizedData.city}, ${sanitizedData.state} - ${sanitizedData.pincode}</p>
      <h4>Product List:</h4>
      ${generateProductTable(data.products, type === 'custom')}
    `;
  } else if (type === 'service') {
    detailsHtml = `
      <h3>Service Request</h3>
      <p><strong>Invoice:</strong> ${sanitizedData.invoiceNo}</p>
      <p><strong>Category:</strong> ${sanitizedData.category}</p>
      <p><strong>Product:</strong> ${sanitizedData.product}</p>
      <p><strong>Issue:</strong> ${sanitizedData.message}</p>
      <p><strong>Address:</strong> ${sanitizedData.address}, ${sanitizedData.city}, ${sanitizedData.state} - ${sanitizedData.pincode}</p>
    `;
  } else if (type === 'dealership') {
    detailsHtml = `
      <h3>Dealership Application</h3>
      <p><strong>Business:</strong> ${sanitizedData.businessName} (${sanitizedData.businessType})</p>
      <p><strong>GST:</strong> ${sanitizedData.gst}</p>
      <p><strong>Space:</strong> ${sanitizedData.space} sq. ft.</p>
      <p><strong>Turnover:</strong> ${sanitizedData.turnover}</p>
      <p><strong>Address:</strong> ${sanitizedData.address}, ${sanitizedData.city}, ${sanitizedData.state} - ${sanitizedData.pincode}</p>
      <p><strong>Message:</strong> ${sanitizedData.message}</p>
    `;
  }

  const mailOptions = {
    from: `"Athala Website" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_RECEIVER,
    replyTo: sanitizedData.email,
    subject: `[${type?.toUpperCase()}] Enquiry from ${sanitizedData.name}`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h2 style="color: #2563eb;">New Website Enquiry: ${type?.toUpperCase()}</h2>
        <hr style="border: 1px solid #eee; margin: 20px 0;" />
        <h3>Contact Info</h3>
        <p><strong>Name:</strong> ${sanitizedData.name}</p>
        <p><strong>Email:</strong> ${sanitizedData.email}</p>
        <p><strong>Phone:</strong> ${sanitizedData.phone}</p>
        ${detailsHtml}
      </div>
    `,
  };

  try {
    // OPTIMIZATION: Removed await transporter.verify();
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error("SMTP Error:", error);
    res.status(500).json({ message: 'Failed to send email.' });
  }
}