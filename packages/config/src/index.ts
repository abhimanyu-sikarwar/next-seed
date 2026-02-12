// Shared configuration for GHOOSE platform

// Export site configuration
export * from './site';
export * from './content';

export const GST_RATE = 0.4; // 40% GST rate

export const SERVICE_CATEGORIES = {
  DOCUMENT_SERVICES: 'document_services',
  CLEARANCES_PERMITS: 'clearances_permits',
  UTILITY_SERVICES: 'utility_services',
  TAX_REVENUE: 'tax_revenue',
} as const;

export const USER_ROLES = {
  CITIZEN: 'citizen',
  OFFICIAL: 'official',
  ADMIN: 'admin',
  AUDITOR: 'auditor',
} as const;

export const SERVICE_STATUS = {
  BID_PLACED: 'bid_placed',
  ASK_MATCHED: 'ask_matched',
  PAYMENT_PROCESSED: 'payment_processed',
  DOCUMENTS_UNDER_REVIEW: 'documents_under_review',
  PROCESSING_STARTED: 'processing_started',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  SERVICE_DELIVERED: 'service_delivered',
  FEEDBACK_COLLECTED: 'feedback_collected',
} as const;

export const PAYMENT_METHODS = {
  UPI: 'upi',
  NET_BANKING: 'net_banking',
  CARD: 'card',
  WALLET: 'wallet',
} as const;

export const DOCUMENT_TYPES = {
  AADHAAR: 'aadhaar',
  PAN: 'pan',
  PASSPORT: 'passport',
  DRIVING_LICENSE: 'driving_license',
  BIRTH_CERTIFICATE: 'birth_certificate',
  PROPERTY_DEED: 'property_deed',
  OTHER: 'other',
} as const;

// API Configuration
export const API_CONFIG = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  RATE_LIMIT: {
    WINDOW_MS: 15 * 60 * 1000, // 15 minutes
    MAX_REQUESTS: 100,
  },
  UPLOAD: {
    MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
  },
} as const;

// Integrity Index Weights
export const INTEGRITY_WEIGHTS = {
  CONSCIENTIOUS_OBJECTIONS: 0.4,
  SERVICE_DELIVERY_TIME: 0.2,
  USER_FEEDBACK: 0.2,
  COMPLAINT_RESOLUTION: 0.1,
  TRANSPARENCY_SCORE: 0.1,
} as const;

// SLA Configuration (in hours)
export const SLA_CONFIG = {
  PASSPORT_PROCESSING: 48,
  CUSTOMS_CLEARANCE: 24,
  PROPERTY_REGISTRATION: 72,
  BIRTH_CERTIFICATE: 24,
  UTILITY_CONNECTION: 168, // 7 days
} as const;

// Email Templates
export const EMAIL_TEMPLATES = {
  WELCOME: 'welcome',
  BID_MATCHED: 'bid_matched',
  PAYMENT_RECEIVED: 'payment_received',
  SERVICE_COMPLETED: 'service_completed',
  PASSWORD_RESET: 'password_reset',
  OTP_VERIFICATION: 'otp_verification',
} as const;

// Notification Settings
export const NOTIFICATION_CONFIG = {
  CHANNELS: ['email', 'push', 'sms'] as const,
  TYPES: {
    BID_MATCHED: { email: true, push: true, sms: false },
    ASK_ACCEPTED: { email: true, push: true, sms: false },
    PAYMENT_RECEIVED: { email: true, push: true, sms: true },
    STATUS_UPDATE: { email: true, push: true, sms: false },
    SERVICE_COMPLETED: { email: true, push: true, sms: true },
    SYSTEM_ALERT: { email: true, push: true, sms: false },
  },
} as const;

// Validation Rules
export const VALIDATION_RULES = {
  PASSWORD: {
    MIN_LENGTH: 8,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBER: true,
    REQUIRE_SPECIAL: true,
  },
  MOBILE: {
    PATTERN: /^[6-9]\d{9}$/,
  },
  EMAIL: {
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },
  AADHAAR: {
    PATTERN: /^\d{12}$/,
  },
  PAN: {
    PATTERN: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
  },
} as const;

// Cache Configuration
export const CACHE_CONFIG = {
  TTL: {
    SHORT: 60, // 1 minute
    MEDIUM: 300, // 5 minutes
    LONG: 3600, // 1 hour
    VERY_LONG: 86400, // 24 hours
  },
} as const;

// Export utility function to get config from environment
export function getConfig() {
  return {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3001', 10),
    apiUrl: process.env.API_URL || 'http://localhost:3001',
    webUrl: process.env.WEB_URL || 'http://localhost:3000',
    database: {
      uri: process.env.MONGODB_URI || 'mongodb://localhost:27017',
      name: process.env.MONGODB_NAME || 'ghoose',
    },
    jwt: {
      secret: process.env.JWT_SECRET || 'your-secret-key',
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
      refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
    },
    email: {
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT || '587', 10),
      secure: process.env.EMAIL_SECURE === 'true',
      user: process.env.EMAIL_USER || '',
      password: process.env.EMAIL_PASSWORD || '',
    },
    cloudflare: {
      apiKey: process.env.CLOUDFLARE_API_KEY || '',
      zone: process.env.CLOUDFLARE_ZONE || '',
    },
  };
}
