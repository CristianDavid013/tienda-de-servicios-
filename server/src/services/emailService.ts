import nodemailer from 'nodemailer';

// Create a transporter using Ethereal (mock) for development
// In production, we would use environment variables for real SMTP
const createTransporter = async () => {
    // Only create test account if we don't have real credentials (mock logic)
    // For now, always use Ethereal for demo purposes as requested
    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
            user: testAccount.user, // generated ethereal user
            pass: testAccount.pass, // generated ethereal password
        },
    });

    return { transporter, testAccount };
};

interface EmailOptions {
    to: string;
    subject: string;
    html: string;
}

export const sendEmail = async ({ to, subject, html }: EmailOptions) => {
    try {
        const { transporter } = await createTransporter();

        const info = await transporter.sendMail({
            from: '"Service Marketplace" <noreply@marketplace.com>', // sender address
            to, // list of receivers
            subject, // Subject line
            html, // html body
        });

        console.log("Message sent: %s", info.messageId);
        // Preview only available when sending through an Ethereal account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

        return info;
    } catch (error) {
        console.error("Error sending email:", error);
        // Don't fail the request if email fails, just log it
    }
};
