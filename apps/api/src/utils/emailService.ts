import nodemailer from 'nodemailer';
import { logger } from './logger';

export class EmailService {
    private transporter: nodemailer.Transporter;

    constructor() {
        // Configure email transporter
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    }

    /**
     * Send RSVP invitation email
     */
    async sendRSVPInvitation(to: string, guestName: string, eventDetails: any, rsvpLink: string): Promise<void> {
        try {
            const htmlContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
                        .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
                        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>💒 You're Invited! 💒</h1>
                        </div>
                        <div class="content">
                            <p>Dear ${guestName},</p>
                            <p>We are delighted to invite you to celebrate our special day!</p>

                            <h3>Wedding Details:</h3>
                            <p><strong>Couple:</strong> ${eventDetails.brideName} & ${eventDetails.groomName}</p>
                            <p><strong>Date:</strong> ${new Date(eventDetails.weddingDate).toLocaleDateString()}</p>
                            <p><strong>Venue:</strong> ${eventDetails.primaryVenue}</p>

                            <p>Please confirm your attendance by clicking the button below:</p>

                            <div style="text-align: center;">
                                <a href="${rsvpLink}" class="button">RSVP Now</a>
                            </div>

                            <p>We look forward to celebrating with you!</p>
                            <p>With love,<br>${eventDetails.brideName} & ${eventDetails.groomName}</p>
                        </div>
                        <div class="footer">
                            <p>Powered by With Love - Wedding Management Platform</p>
                        </div>
                    </div>
                </body>
                </html>
            `;

            await this.transporter.sendMail({
                from: `"${eventDetails.brideName} & ${eventDetails.groomName}" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
                to,
                subject: `You're Invited to ${eventDetails.brideName} & ${eventDetails.groomName}'s Wedding!`,
                html: htmlContent
            });

            logger.info(`RSVP invitation sent to ${to}`);
        } catch (error: any) {
            logger.error('Error sending RSVP invitation:', error);
            throw new Error(`Failed to send invitation: ${error.message}`);
        }
    }

    /**
     * Send bulk RSVP invitations
     */
    async sendBulkRSVPInvitations(guests: Array<{ email: string; name: string; rsvpLink: string }>, eventDetails: any): Promise<{ success: number; failed: number }> {
        const results = { success: 0, failed: 0 };

        for (const guest of guests) {
            try {
                await this.sendRSVPInvitation(guest.email, guest.name, eventDetails, guest.rsvpLink);
                results.success++;
                // Add delay to avoid rate limiting
                await new Promise(resolve => setTimeout(resolve, 100));
            } catch (error) {
                results.failed++;
            }
        }

        return results;
    }

    /**
     * Send photo upload notification
     */
    async sendPhotoUploadNotification(to: string, uploaderName: string, photoCount: number): Promise<void> {
        try {
            await this.transporter.sendMail({
                from: process.env.SMTP_FROM || process.env.SMTP_USER,
                to,
                subject: 'New Photos Uploaded to Your Wedding Gallery',
                html: `
                    <p>Hello!</p>
                    <p>${uploaderName} has uploaded ${photoCount} new photo(s) to your wedding gallery.</p>
                    <p>Log in to your dashboard to view them!</p>
                `
            });

            logger.info(`Photo upload notification sent to ${to}`);
        } catch (error: any) {
            logger.error('Error sending photo notification:', error);
        }
    }
}

// Export singleton instance
export const emailService = new EmailService();
