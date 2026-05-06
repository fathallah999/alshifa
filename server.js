const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allows requests from Vercel frontend or local development
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Health check endpoint (useful for Render deployment verification)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', timestamp: new Date() });
});

app.get('/', (req, res) => {
  res.send('Al-Shifa Hijama Clinic Backend API is running.');
});

// POST endpoint to handle reservations
app.post('/reservation', async (req, res) => {
  try {
    const { name, phone, date, timeSlot, service, message } = req.body;

    // Server-side Input Validation
    if (!name || name.trim().length < 3) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name is required and must be at least 3 characters long.' 
      });
    }

    if (!phone || phone.trim().length < 7) {
      return res.status(400).json({ 
        success: false, 
        message: 'A valid phone number is required.' 
      });
    }

    if (!date) {
      return res.status(400).json({ 
        success: false, 
        message: 'An appointment date is required.' 
      });
    }

    // Configure Nodemailer with Gmail SMTP
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.warn('EMAIL_USER or EMAIL_PASS environment variables are missing. Logging booking info to console instead of sending email.');
      console.log('Booking details:', { name, phone, date, timeSlot, service, message });
      
      // Still return success to front-end for a smoother demo experience if env variables aren't configured yet
      return res.status(200).json({
        success: true,
        message: 'Reservation request logged (Email credentials not configured yet).'
      });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: emailUser,
        pass: emailPass
      }
    });

    // Email templates
    const emailSubject = `🚨 New Al-Shifa Appointment Request: ${name}`;
    
    const emailText = `
      NEW APPOINTMENT RESERVATION REQUEST
      ----------------------------------
      Name: ${name}
      Phone: ${phone}
      Service Requested: ${service || 'Hijama Therapy'}
      Date: ${date}
      Preferred Time: ${timeSlot || 'Not Specified'}
      
      Additional Message/Health Notes:
      ${message || 'No additional notes provided.'}
    `;

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
        <div style="background-color: #2563eb; color: #ffffff; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h2 style="margin: 0; font-size: 24px;">New Session Reservation</h2>
          <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">Al-Shifa Hijama & Holistic Clinic</p>
        </div>
        
        <div style="padding: 20px; color: #334155;">
          <p style="font-size: 16px; line-height: 1.5; color: #475569;">
            You have received a new booking inquiry. Below are the patient details:
          </p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9; font-weight: bold; width: 35%;">Patient Name:</td>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9; font-weight: bold;">Phone Number:</td>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9;">
                <a href="tel:${phone}" style="color: #2563eb; text-decoration: none;">${phone}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9; font-weight: bold;">Selected Service:</td>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9; font-weight: bold; color: #0d9488;">${service || 'Hijama Therapy'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9; font-weight: bold;">Preferred Date:</td>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9;">${date}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9; font-weight: bold;">Time Slot:</td>
              <td style="padding: 10px 0; border-b: 1px solid #f1f5f9;">${timeSlot || 'Not Specified'}</td>
            </tr>
          </table>

          <div style="margin-top: 25px; background-color: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #f1f5f9;">
            <p style="margin: 0 0 5px 0; font-weight: bold; font-size: 14px; color: #475569;">Additional Notes:</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #64748b; font-style: italic;">
              "${message || 'No additional notes provided.'}"
            </p>
          </div>
          
          <div style="margin-top: 30px; text-align: center;">
            <a href="https://wa.me/${phone.replace(/[^0-9]/g, '')}" style="background-color: #10b981; color: #ffffff; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 8px; font-size: 14px; display: inline-block;">
              Reply via WhatsApp
            </a>
          </div>
        </div>

        <div style="background-color: #f8fafc; padding: 15px; text-align: center; font-size: 11px; color: #94a3b8; border-radius: 0 0 8px 8px; border-top: 1px solid #f1f5f9;">
          &copy; ${new Date().getFullYear()} Al-Shifa Hijama Clinic. Automated Booking Notification.
        </div>
      </div>
    `;

    // Mail Options
    const mailOptions = {
      from: `"Al-Shifa Booking Notification" <${emailUser}>`,
      to: emailUser, // Send to the clinic owner themselves
      subject: emailSubject,
      text: emailText,
      html: emailHtml,
      replyTo: emailUser
    };

    // Send Mail
    await transporter.sendMail(mailOptions);

    return res.status(200).json({ 
      success: true, 
      message: 'Reservation request submitted successfully. Email notification sent!' 
    });

  } catch (error) {
    console.error('Error handling reservation:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'An internal server error occurred while sending email. Please try booking directly via WhatsApp.' 
    });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});