const express = require('express');
const nodemailer = require('nodemailer');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// In-memory store for verification tokens (for demonstration purposes)
const verificationTokens = new Map(); // email -> token
const verifiedEmails = new Set(); // email

// Nodemailer transporter (replace with your actual email service details)
const transporter = nodemailer.createTransport({
  service: 'gmail', // e.g., 'gmail', 'outlook', or your SMTP details
  auth: {
    user: 'noreply.curebooking@gmail.com', // Your email address
    pass: 'zurn mbvz ewly ztlr',   // Your email password or app-specific password
  },
});

// Endpoint to send verification email
app.post('/api/send-verification-email', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }

  // Generate a unique token
  const token = crypto.randomBytes(20).toString('hex');
  verificationTokens.set(email, token);

  const verificationLink = `/verify?token=${token}&email=${email}`;

  const mailOptions = {
    from: 'noreply.curebooking@gmail.com',
    to: email,
    subject: 'Verify Your Email Address - company-name',
    html: `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Email Verification</title>
        <!--[if mso]>
        <noscript>
          <xml>
            <o:OfficeDocumentSettings>
              <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
          </xml>
        </noscript>
        <![endif]-->
        <style>
          /* Reset styles */
          body, table, td, p, a, li, blockquote {
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
          }
          table, td {
            mso-table-lspace: 0pt;
            mso-table-rspace: 0pt;
          }
          img {
            -ms-interpolation-mode: bicubic;
            border: 0;
            height: auto;
            line-height: 100%;
            outline: none;
            text-decoration: none;
          }
          
          /* Main styles */
          body {
            height: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            background-color: #f8f9fa;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }
          
          .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
          }
          
          .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 40px 20px;
            text-align: center;
          }
          
          .header h1 {
            color: #ffffff;
            margin: 0;
            font-size: 28px;
            font-weight: 300;
            letter-spacing: 1px;
          }
          
          .content {
            padding: 50px 40px;
            text-align: center;
          }
          
          .content h2 {
            color: #333333;
            font-size: 24px;
            font-weight: 600;
            margin: 0 0 20px 0;
            line-height: 1.3;
          }
          
          .content p {
            color: #666666;
            font-size: 16px;
            line-height: 1.6;
            margin: 0 0 30px 0;
          }
          
          .verification-button {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: #ffffff !important;
            text-decoration: none;
            padding: 16px 40px;
            border-radius: 50px;
            font-size: 16px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
            transition: all 0.3s ease;
          }
          
          .verification-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
          }
          
          .security-note {
            background-color: #f8f9fa;
            border-left: 4px solid #667eea;
            padding: 20px;
            margin: 40px 0;
            border-radius: 0 8px 8px 0;
          }
          
          .security-note p {
            margin: 0;
            font-size: 14px;
            color: #555555;
          }
          
          .footer {
            background-color: #2c3e50;
            padding: 30px 40px;
            text-align: center;
          }
          
          .footer p {
            color: #bdc3c7;
            font-size: 14px;
            margin: 0 0 10px 0;
            line-height: 1.5;
          }
          
          .footer a {
            color: #667eea;
            text-decoration: none;
          }
          
          .social-links {
            margin-top: 20px;
          }
          
          .social-links a {
            display: inline-block;
            margin: 0 10px;
            width: 40px;
            height: 40px;
            background-color: #34495e;
            border-radius: 50%;
            line-height: 40px;
            text-align: center;
            color: #ffffff;
            text-decoration: none;
            font-size: 16px;
          }
          
          /* Responsive styles */
          @media screen and (max-width: 600px) {
            .email-container {
              width: 100% !important;
            }
            
            .content {
              padding: 30px 20px !important;
            }
            
            .header {
              padding: 30px 20px !important;
            }
            
            .header h1 {
              font-size: 24px !important;
            }
            
            .content h2 {
              font-size: 20px !important;
            }
            
            .verification-button {
              padding: 14px 30px !important;
              font-size: 14px !important;
            }
            
            .footer {
              padding: 20px 15px !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="email-container">
          <!-- Header -->
          <div class="header">
            <h1>company-name</h1>
          </div>
          
          <!-- Main Content -->
          <div class="content">
            <h2>Verify Your Email Address</h2>
            <p>Thank you for joining company-name! We're excited to have you on board.</p>
            <p>To complete your registration and secure your account, please verify your email address by clicking the button below:</p>
            
            <a href="${verificationLink}" class="verification-button">Verify Email Address</a>
            
            <div class="security-note">
              <p><strong>Security Notice:</strong> This verification link will expire in 24 hours for your security. If you didn't create an account with CureBooking, please ignore this email.</p>
            </div>
            
            <p>If the button above doesn't work, you can copy and paste the following link into your browser:</p>
            <p style="word-break: break-all; color: #667eea; font-size: 14px;">${verificationLink}</p>
          </div>
          
          <!-- Footer -->
          <div class="footer">
            <p><strong>CureBooking Team</strong></p>
            <p>Making healthcare accessible for everyone</p>
            <p>If you have any questions, feel free to <a href="mailto:support@example.com">contact our support team</a></p>
            
            <div class="social-links">
              <a href="#" title="Facebook">📘</a>
              <a href="#" title="Twitter">🐦</a>
              <a href="#" title="LinkedIn">💼</a>
              <a href="#" title="Instagram">📷</a>
            </div>
            
            <p style="margin-top: 20px; font-size: 12px;">
              © 2025 company-name. All rights reserved.<br>
              This email was sent to ${email}
            </p>
          </div>
        </div>
      </body>
      </html>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Verification email sent to ${email} with token: ${token}`); // For demonstration
    res.status(200).json({ message: 'Verification email sent. Please check your inbox.' });
  } catch (error) {
    console.error('Error sending verification email:', error);
    res.status(500).json({ error: 'Failed to send verification email.' });
  }
});

// Endpoint to verify email
app.get('/api/verify-email', (req, res) => {
  const { token, email } = req.query;

  if (!token || !email) {
    return res.status(400).json({ error: 'Token and email are required for verification.' });
  }

  if (verificationTokens.has(email) && verificationTokens.get(email) === token) {
    verifiedEmails.add(email);
    verificationTokens.delete(email); // Token used, remove it
    res.status(200).json({ message: 'Email verified successfully!' });
  } else {
    res.status(400).json({ error: 'Invalid or expired verification token.' });
  }
});

// Endpoint to check verification status (optional)
app.get('/api/check-verification', (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }
  if (verifiedEmails.has(email)) {
    res.status(200).json({ verified: true, message: 'Email is verified.' });
  } else {
    res.status(200).json({ verified: false, message: 'Email is not verified.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});