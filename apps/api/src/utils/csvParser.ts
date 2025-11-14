import { parse } from 'csv-parse';
import { Readable } from 'stream';

export class CSVParser {
    /**
     * Parse CSV buffer to array of objects
     */
    static async parseCSV<T>(buffer: Buffer, columns: string[]): Promise<T[]> {
        return new Promise((resolve, reject) => {
            const records: T[] = [];
            const stream = Readable.from(buffer);

            stream
                .pipe(parse({
                    columns: true,
                    skip_empty_lines: true,
                    trim: true,
                    cast: true
                }))
                .on('data', (record) => {
                    records.push(record);
                })
                .on('end', () => {
                    resolve(records);
                })
                .on('error', (error) => {
                    reject(new Error(`CSV parsing error: ${error.message}`));
                });
        });
    }

    /**
     * Parse guest CSV
     */
    static async parseGuestCSV(buffer: Buffer): Promise<any[]> {
        const records = await this.parseCSV(buffer, [
            'firstName',
            'lastName',
            'email',
            'phone',
            'relationshipType',
            'dietaryRestrictions',
            'plusOneAllowed',
            'plusOneCount'
        ]);

        // Transform and validate
        return records.map((record: any) => ({
            firstName: record.firstName,
            lastName: record.lastName,
            email: record.email,
            phone: record.phone || '',
            relationshipType: record.relationshipType || 'friends',
            dietaryRestrictions: record.dietaryRestrictions || '',
            plusOneAllowed: record.plusOneAllowed === 'true' || record.plusOneAllowed === true,
            plusOneCount: parseInt(record.plusOneCount) || 0
        }));
    }

    /**
     * Generate CSV from array of objects
     */
    static generateCSV(data: any[], headers: string[]): string {
        if (data.length === 0) {
            return headers.join(',') + '\n';
        }

        const csvRows = [];

        // Add header row
        csvRows.push(headers.join(','));

        // Add data rows
        for (const row of data) {
            const values = headers.map(header => {
                const value = row[header];
                // Escape values containing commas or quotes
                if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                    return `"${value.replace(/"/g, '""')}"`;
                }
                return value ?? '';
            });
            csvRows.push(values.join(','));
        }

        return csvRows.join('\n');
    }

    /**
     * Export guests to CSV
     */
    static exportGuestsToCSV(guests: any[]): string {
        const headers = [
            'firstName',
            'lastName',
            'email',
            'phone',
            'relationshipType',
            'rsvpStatus',
            'plusOneAllowed',
            'plusOneCount',
            'dietaryRestrictions',
            'invitationSent',
            'invitationSentAt',
            'rsvpRespondedAt'
        ];

        return this.generateCSV(guests, headers);
    }
}
