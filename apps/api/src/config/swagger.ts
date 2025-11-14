import swaggerJSDoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Ghoose Server API',
            version: '1.0.0',
            description: 'A comprehensive API for the MCP Server application',
            contact: {
                name: 'Abhimanyu Sikarwar',
                email: 'contact@example.com',
            },
            license: {
                name: 'MIT',
                url: 'https://opensource.org/licenses/MIT',
            },
        },
        servers: [
            {
                url: process.env.API_BASE_URL || 'http://localhost:3000',
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
                apiKey: {
                    type: 'apiKey',
                    in: 'header',
                    name: 'x-api-key',
                },
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            description: 'Unique user identifier',
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'User email address',
                        },
                        name: {
                            type: 'string',
                            description: 'User full name',
                        },
                        profilePicture: {
                            type: 'string',
                            description: 'URL to user profile picture',
                        },
                        subscription: {
                            type: 'string',
                            enum: ['free', 'premium', 'enterprise'],
                            description: 'User subscription tier',
                        },
                        authProvider: {
                            type: 'string',
                            enum: ['local', 'google', 'apple'],
                            description: 'Authentication provider',
                        },
                        emailVerified: {
                            type: 'boolean',
                            description: 'Email verification status',
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Account creation timestamp',
                        },
                    },
                },
                UserUpdateRequest: {
                    type: 'object',
                    properties: {
                        name: {
                            type: 'string',
                            description: 'User full name',
                        },
                        profilePicture: {
                            type: 'string',
                            description: 'URL to user profile picture',
                        },
                    },
                },
                UserRegistrationRequest: {
                    type: 'object',
                    required: ['email', 'password', 'name'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'User email address',
                        },
                        password: {
                            type: 'string',
                            minLength: 6,
                            description: 'User password (minimum 6 characters)',
                        },
                        name: {
                            type: 'string',
                            description: 'User full name',
                        },
                    },
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'User email address',
                        },
                        password: {
                            type: 'string',
                            description: 'User password',
                        },
                    },
                },
                GoogleSignInRequest: {
                    type: 'object',
                    required: ['idToken'],
                    properties: {
                        idToken: {
                            type: 'string',
                            description: 'Google ID token',
                        },
                    },
                },
                AppleSignInRequest: {
                    type: 'object',
                    required: ['idToken'],
                    properties: {
                        idToken: {
                            type: 'string',
                            description: 'Apple ID token',
                        },
                    },
                },
                RefreshTokenRequest: {
                    type: 'object',
                    required: ['refreshToken'],
                    properties: {
                        refreshToken: {
                            type: 'string',
                            description: 'Refresh token',
                        },
                    },
                },
                Tokens: {
                    type: 'object',
                    properties: {
                        accessToken: {
                            type: 'string',
                            description: 'JWT access token',
                        },
                        refreshToken: {
                            type: 'string',
                            description: 'JWT refresh token',
                        },
                    },
                },
                AuthResponse: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: true,
                        },
                        data: {
                            type: 'object',
                            properties: {
                                user: {
                                    $ref: '#/components/schemas/User',
                                },
                                tokens: {
                                    $ref: '#/components/schemas/Tokens',
                                },
                                isNewUser: {
                                    type: 'boolean',
                                    description: 'Whether this is a new user (for OAuth flows)',
                                },
                            },
                        },
                    },
                },
                UserPreferences: {
                    type: 'object',
                    properties: {
                        theme: {
                            type: 'string',
                            enum: ['light', 'dark', 'system'],
                            description: 'UI theme preference',
                        },
                        language: {
                            type: 'string',
                            description: 'Language preference (ISO 639-1 code)',
                        },
                        notifications: {
                            type: 'object',
                            properties: {
                                email: {
                                    type: 'boolean',
                                    description: 'Email notifications enabled',
                                },
                                push: {
                                    type: 'boolean',
                                    description: 'Push notifications enabled',
                                },
                            },
                        },
                    },
                },
                UserStats: {
                    type: 'object',
                    properties: {
                        totalRequests: {
                            type: 'number',
                            description: 'Total API requests made by user',
                        },
                        lastActivity: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last activity timestamp',
                        },
                    },
                },
                ApiResponse: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            description: 'Request success status',
                        },
                        data: {
                            type: 'object',
                            description: 'Response data',
                        },
                        message: {
                            type: 'string',
                            description: 'Response message',
                        },
                    },
                },
                ErrorResponse: {
                    type: 'object',
                    properties: {
                        success: {
                            type: 'boolean',
                            example: false,
                        },
                        error: {
                            type: 'string',
                            description: 'Error message',
                        },
                        details: {
                            type: 'object',
                            description: 'Additional error details',
                        },
                    },
                },
                HealthCheckResponse: {
                    type: 'object',
                    properties: {
                        status: {
                            type: 'string',
                            enum: ['ok', 'error'],
                            description: 'Health check status',
                        },
                        timestamp: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Health check timestamp',
                        },
                        uptime: {
                            type: 'number',
                            description: 'Server uptime in seconds',
                        },
                        database: {
                            type: 'object',
                            properties: {
                                connected: {
                                    type: 'boolean',
                                    description: 'Database connection status',
                                },
                            },
                        },
                    },
                },
            },
        },
        tags: [
            {
                name: 'Authentication',
                description: 'User authentication and authorization endpoints',
            },
            {
                name: 'Users',
                description: 'User profile and account management endpoints',
            },
            {
                name: 'Health',
                description: 'System health and monitoring endpoints',
            },
        ],
    },
    apis: [
        './src/routes/*.ts',
        './src/controllers/*.ts',
        './src/api/*.ts',
    ],
};

export const swaggerSpec = swaggerJSDoc(options);