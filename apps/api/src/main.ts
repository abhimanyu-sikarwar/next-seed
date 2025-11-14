import { APIServer } from './api/server';
import 'dotenv/config';

// Main execution
async function main(): Promise<void> {
    const args = process.argv.slice(2);

    const port = parseInt(process.env.PORT || '3030');
    const server = new APIServer(port);
    await server.start();
}

if (require.main === module) {
    main().catch(console.error);
}
