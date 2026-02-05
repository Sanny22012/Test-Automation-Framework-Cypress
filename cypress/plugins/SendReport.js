const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');

// Hardcoded email and password
const emailUser = 'sanny.anand.osv@fedex.com';  // Your Outlook email address
const emailPassword = 'Magic@201009';  // Your Outlook email password

// Debugging: Log a message when the script is running
console.log('Running SendReport.js...');

// Set the path for the mochawesome.html report
const reportPath = path.join(
  'C:/Users/Public/6223267/eai-3534869-fusertshipcypressautomation-New_Update/mochawesome-report',
  'mochawesome.html'
);

// Log the report path to check if it's correct
console.log('Report path:', reportPath);

// Check if the file exists before sending
if (fs.existsSync(reportPath)) {
  console.log('Report file found:', reportPath);

  // Set up nodemailer transporter with hardcoded credentials
  let transporter = nodemailer.createTransport({
    host: 'smtp.office365.com',  // Correct SMTP server for Outlook
    port: 587,  // Standard TLS port
    secure: false,  // Use STARTTLS (recommended for Office 365)
    auth: {
      user: emailUser,
      pass: emailPassword,
    },
    connectionTimeout: 10000,  // 10 seconds timeout
    socketTimeout: 10000,      // 10 seconds socket timeout
  });

  let mailOptions = {
    from: emailUser,  // Sender's email address
    to: 'sanny.anand.osv@fedex.com',  // Recipient's email address (could be the same or different)
    subject: 'Cypress Test Report',
    text: 'Please find attached the Cypress test report.',
    attachments: [
      {
        filename: 'mochawesome.html',
        path: reportPath,  // Attach the mochawesome.html file
      },
    ],
  };

  // Send email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Error occurred:', error);
    } else {
      console.log('Email sent successfully:', info.response);
    }
  });

} else {
  console.log('❌ Report file does not exist at the provided path');
}
