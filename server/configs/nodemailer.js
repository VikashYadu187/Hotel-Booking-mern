import nodemailer from 'nodemailer';

// Create a transporter object using the SMTP settings
const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com', 
    port: 587, 
    auth: {
        user: process.env.SMTP_USER, 
        pass: process.env.SMTP_PASS,
    },
    // Don't keep a booking request waiting on an unresponsive mail server
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
});

// Export the transporter
export default transporter;