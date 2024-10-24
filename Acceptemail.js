const nodejsmailer = require('nodemailer');

// Mail options template
const mailOptions = {
    from: 'vmadhikunta@gmail.com',
    to: '', // to be updated dynamically
    subject: "Your Form Has Been Accepted - IIIT Manipur",
    text: "Dear Applicant,\n\nCongratulations! We are pleased to inform you that your form has been successfully accepted by IIIT Manipur. Our team will contact you soon with further details.\n\nIf you have any questions in the meantime, feel free to reply to this email.\n\nBest regards,\nIIIT Manipur Admissions Team",
    html: `
        <h2 style="color:#5c5c5c;">Dear Applicant,</h2>
        <p>Congratulations! We are pleased to inform you that your form has been <strong>successfully accepted</strong> by <strong>IIIT Manipur</strong>.</p>
        <p>Our team will contact you soon with further details.</p>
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
function sendacceptedEmail(recipientEmail) {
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
    sendacceptedEmail
};
