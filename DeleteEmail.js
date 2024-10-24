const nodejsmailer = require('nodemailer');

// Mail options template
const mailOptions = {
    from: 'vmadhikunta@gmail.com',
    to: '', // to be updated dynamically
    subject: "Application Status - IIIT Manipur",
    text: "Dear Applicant,\n\nWe regret to inform you that your application to IIIT Manipur has been rejected. However, we encourage you to review the submission guidelines and try applying again in the future.\n\nIf you have any questions or need further assistance, feel free to reply to this email.\n\nBest regards,\nIIIT Manipur Admissions Team",
    html: `
        <h2 style="color:#5c5c5c;">Dear Applicant,</h2>
        <p>We regret to inform you that your application to <strong>IIIT Manipur</strong> has been <strong>rejected</strong>.</p>
        <p>However, we encourage you to review the submission guidelines and try applying again in the future.</p>
        <p>If you have any questions or need further assistance, feel free to <a href="mailto:vmadhikunta@gmail.com">reply to this email</a>.</p>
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
function rejectedemail(recipientEmail) {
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
    rejectedemail
};
