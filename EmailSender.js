const nodejsmailer = require('nodemailer');

// Mail options template
const mailOptions = {
    from: 'vmadhikunta@gmail.com',
    to: '', // to be updated dynamically
    subject: "Thank You for Submitting Your Form - IIIT Manipur",
    text: "Dear Applicant,\n\nThank you for submitting your form to IIIT Manipur. Our admin team will review your application and get in touch with you shortly.\n\nIf you have any questions in the meantime, feel free to reply to this email.\n\nBest regards,\nIIIT Manipur Admissions Team",
    html: `
        <h2 style="color:#5c5c5c;">Dear Applicant,</h2>
        <p>Thank you for submitting your form to <strong>IIIT Manipur</strong>.</p>
        <p>Our admin team will review your application and get in touch with you shortly.</p>
        <p>If you have any questions in the meantime, feel free to <a href="mailto:vmadhikunta@gmail.com">reply to this email</a>.</p>
        <br>
        <p>Best regards,</p>
        <p><strong>IIIT Manipur Admissions Team</strong></p>
    `,
};

// Transporter configuration for Gmail (use environment variables for security)
const transporter = nodejsmailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'vmadhikunta@gmail.com',
        pass: 'brjnmztgeugftccp' // move this to .env for security
    }
});

// Send email function
function sendEmail(recipientEmail) {
    // Update the `to` field dynamically for each recipient
    const dynamicMailOptions = { ...mailOptions, to: recipientEmail };

    transporter.sendMail(dynamicMailOptions, function (error, info) {
        if (error) {
            console.log(error);
        } else {
            console.log('Email Sent: ' + info.response);
        }
    });
}

// Export sendEmail function
module.exports = {
    sendEmail
};
