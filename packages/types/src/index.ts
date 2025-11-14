// Shared TypeScript types for GHOOSE platform

// User Types
export enum UserRole {
  CITIZEN = 'citizen',
  OFFICIAL = 'official',
  ADMIN = 'admin',
  AUDITOR = 'auditor',
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  aadhaarNumber?: string;
  name: string;
  mobile: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CitizenProfile extends User {
  role: UserRole.CITIZEN;
  address?: Address;
  panNumber?: string;
  transactionHistory: string[];
  trustScore: number;
}

export interface OfficialProfile extends User {
  role: UserRole.OFFICIAL;
  employeeId: string;
  department: string;
  designation: string;
  jurisdiction: string[];
  servicesOffered: string[];
  integrityIndex: number;
  earningsHistory: Transaction[];
  teamMembers: string[];
}

export interface Address {
  street: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

// Service Types
export enum ServiceCategory {
  DOCUMENT_SERVICES = 'document_services',
  CLEARANCES_PERMITS = 'clearances_permits',
  UTILITY_SERVICES = 'utility_services',
  TAX_REVENUE = 'tax_revenue',
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  baseProcessingTime: number; // in days
  standardFee: number;
  requiredDocuments: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Bidding Types
export enum BidStatus {
  PENDING = 'pending',
  MATCHED = 'matched',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
}

export interface Bid {
  id: string;
  userId: string;
  serviceId: string;
  amount: number;
  timeline: number; // in hours
  documents: string[];
  status: BidStatus;
  matchedAskId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Ask {
  id: string;
  officialId: string;
  serviceId: string;
  amount: number;
  timeline: number; // in hours
  conditions?: string;
  status: BidStatus;
  matchedBidId?: string;
  isConscientiousObjector: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Match {
  id: string;
  bidId: string;
  askId: string;
  serviceId: string;
  agreedAmount: number;
  agreedTimeline: number;
  status: MatchStatus;
  createdAt: Date;
  completedAt?: Date;
}

export enum MatchStatus {
  PENDING_PAYMENT = 'pending_payment',
  PAYMENT_CONFIRMED = 'payment_confirmed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  DISPUTED = 'disputed',
  CANCELLED = 'cancelled',
}

// Payment Types
export enum PaymentStatus {
  PENDING = 'pending',
  AUTHORIZED = 'authorized',
  CAPTURED = 'captured',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum PaymentMethod {
  UPI = 'upi',
  NET_BANKING = 'net_banking',
  CARD = 'card',
  WALLET = 'wallet',
}

export interface Transaction {
  id: string;
  matchId: string;
  userId: string;
  amount: number;
  gstAmount: number;
  netAmount: number;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  transactionRef: string;
  createdAt: Date;
  completedAt?: Date;
}

export interface Escrow {
  id: string;
  transactionId: string;
  amount: number;
  status: EscrowStatus;
  releaseCondition: string;
  createdAt: Date;
  releasedAt?: Date;
}

export enum EscrowStatus {
  HELD = 'held',
  RELEASED = 'released',
  REFUNDED = 'refunded',
  DISPUTED = 'disputed',
}

// Document Types
export enum DocumentType {
  AADHAAR = 'aadhaar',
  PAN = 'pan',
  PASSPORT = 'passport',
  DRIVING_LICENSE = 'driving_license',
  BIRTH_CERTIFICATE = 'birth_certificate',
  PROPERTY_DEED = 'property_deed',
  OTHER = 'other',
}

export enum DocumentStatus {
  UPLOADED = 'uploaded',
  PENDING_VERIFICATION = 'pending_verification',
  VERIFIED = 'verified',
  REJECTED = 'rejected',
}

export interface Document {
  id: string;
  userId: string;
  type: DocumentType;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  status: DocumentStatus;
  verifiedBy?: string;
  verifiedAt?: Date;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

// Service Tracking Types
export enum ServiceStatus {
  BID_PLACED = 'bid_placed',
  ASK_MATCHED = 'ask_matched',
  PAYMENT_PROCESSED = 'payment_processed',
  DOCUMENTS_UNDER_REVIEW = 'documents_under_review',
  PROCESSING_STARTED = 'processing_started',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  SERVICE_DELIVERED = 'service_delivered',
  FEEDBACK_COLLECTED = 'feedback_collected',
}

export interface ServiceTracking {
  id: string;
  matchId: string;
  currentStatus: ServiceStatus;
  statusHistory: StatusHistoryItem[];
  estimatedCompletion: Date;
  actualCompletion?: Date;
  slaBreached: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface StatusHistoryItem {
  status: ServiceStatus;
  timestamp: Date;
  updatedBy: string;
  notes?: string;
}

// Integrity Types
export interface IntegrityScore {
  officialId: string;
  score: number;
  conscientiousObjections: number;
  averageServiceTime: number;
  userRating: number;
  complaintResolutionRate: number;
  transparencyScore: number;
  badges: Badge[];
  rank: number;
  lastUpdated: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  awardedAt: Date;
}

// Notification Types
export enum NotificationType {
  BID_MATCHED = 'bid_matched',
  ASK_ACCEPTED = 'ask_accepted',
  PAYMENT_RECEIVED = 'payment_received',
  STATUS_UPDATE = 'status_update',
  SERVICE_COMPLETED = 'service_completed',
  SYSTEM_ALERT = 'system_alert',
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: Date;
}

// Analytics Types
export interface DashboardMetrics {
  totalTransactions: number;
  totalRevenue: number;
  totalGSTCollected: number;
  averageServiceTime: number;
  activeUsers: number;
  topServices: ServiceMetric[];
  revenueByCategory: CategoryRevenue[];
}

export interface ServiceMetric {
  serviceId: string;
  serviceName: string;
  transactionCount: number;
  totalRevenue: number;
  averageFee: number;
  averageProcessingTime: number;
}

export interface CategoryRevenue {
  category: ServiceCategory;
  revenue: number;
  transactionCount: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
  timestamp: Date;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Auth Types
export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat: number;
  exp: number;
}

// Configuration Types
export interface AppConfig {
  env: 'development' | 'staging' | 'production';
  port: number;
  apiUrl: string;
  webUrl: string;
  database: {
    uri: string;
    name: string;
  };
  jwt: {
    secret: string;
    expiresIn: string;
    refreshExpiresIn: string;
  };
  gst: {
    rate: number; // 40%
  };
  payment: {
    providers: PaymentMethod[];
    upi: {
      merchantId: string;
      merchantKey: string;
    };
  };
}
