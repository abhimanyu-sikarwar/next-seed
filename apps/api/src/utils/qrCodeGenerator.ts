import QRCode from 'qrcode';
import crypto from 'crypto';

export class QRCodeGenerator {
    /**
     * Generate a unique token for QR code
     */
    static generateToken(): string {
        return crypto.randomBytes(32).toString('hex');
    }

    /**
     * Generate QR code as data URL
     */
    static async generateQRCode(data: string): Promise<string> {
        try {
            const qrCodeDataURL = await QRCode.toDataURL(data, {
                errorCorrectionLevel: 'H',
                type: 'image/png',
                width: 300,
                margin: 2
            });

            return qrCodeDataURL;
        } catch (error) {
            throw new Error('Failed to generate QR code');
        }
    }

    /**
     * Generate QR code as buffer
     */
    static async generateQRCodeBuffer(data: string): Promise<Buffer> {
        try {
            const buffer = await QRCode.toBuffer(data, {
                errorCorrectionLevel: 'H',
                type: 'png',
                width: 300,
                margin: 2
            });

            return buffer;
        } catch (error) {
            throw new Error('Failed to generate QR code buffer');
        }
    }

    /**
     * Create upload URL with token
     */
    static createUploadUrl(baseUrl: string, token: string): string {
        return `${baseUrl}/api/photos/guest-upload?token=${token}`;
    }
}
