const nodemailer = require("nodemailer");
const { config } = require("../config");

class SMTPTransporter {
    constructor() {
        this.transporter = null;
        this.connected = false;
        this.ready = this.#connect();
    }

    async #connect() {
        if (this.connected) return this.transporter;

        const transporter = nodemailer.createTransport({
            host: config.SMTP_HOST,
            port: config.SMTP_PORT,
            secure: config.NODE_ENV === "production",
            auth: {
                user: config.SMTP_USER,
                pass: config.SMTP_PASS,
            },
        });

        try {
            await transporter.verify();
            console.log("Successfully connected to SMTP server");
        } catch (error) {
            console.error("SMTP server connection failed: ", error);
            return null;
        }

        this.connected = true;
        this.transporter = transporter

        return transporter;
    }

    async sendMail(to, subject, message) {
        try {
            const transporter = (await this.ready) || (await this.#connect());
            if (!transporter) {
                throw new Error("SMTP server is unavailable");
            }

            await transporter.sendMail({
                from: `"Task 5 Dmitry Nerusskov" <${config.SMTP_USER}>`,
                to: to,
                subject: subject,
                text: message,
            });
        } catch (error) {
            console.error("SMTP error while sending mail: ", error);
        }
    }
}

module.exports = {
    smtp: new SMTPTransporter(),
};
