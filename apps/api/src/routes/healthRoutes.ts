/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check endpoint
 *     tags: [Health]
 *     description: Returns the health status of the API and its dependencies
 *     responses:
 *       200:
 *         description: System is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: OK
 *                   description: Overall system status
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   description: Health check timestamp
 *                 uptime:
 *                   type: number
 *                   description: Server uptime in seconds
 *                 memory:
 *                   type: object
 *                   properties:
 *                     rss:
 *                       type: number
 *                       description: Resident Set Size
 *                     heapTotal:
 *                       type: number
 *                       description: Total heap size
 *                     heapUsed:
 *                       type: number
 *                       description: Used heap size
 *                     external:
 *                       type: number
 *                       description: External memory usage
 *                 version:
 *                   type: string
 *                   description: Node.js version
 *                 services:
 *                   type: object
 *                   properties:
 *                     api:
 *                       type: string
 *                       example: operational
 *                       description: API service status
 *                     database:
 *                       type: object
 *                       properties:
 *                         connected:
 *                           type: boolean
 *                           description: Database connection status
 *                         ping:
 *                           type: boolean
 *                           description: Database ping status
 *                         state:
 *                           type: number
 *                           description: MongoDB connection state
 *                         host:
 *                           type: string
 *                           description: Database host
 *       503:
 *         description: System is degraded
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: DEGRADED
 *                   description: Overall system status
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   description: Health check timestamp
 *                 services:
 *                   type: object
 *                   description: Service status details
 *       500:
 *         description: Health check failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

// This file is used for Swagger documentation only
// The actual health route is defined in server.ts
export {};