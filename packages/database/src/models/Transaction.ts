import mongoose, { Document, Schema } from 'mongoose';
import { PaymentStatus, PaymentMethod } from '@ghoose/types';

export interface ITransaction extends Document {
  matchId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  amount: number;
  gstAmount: number;
  netAmount: number;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
  transactionRef: string;
  paymentGatewayResponse?: any;
  createdAt: Date;
  completedAt?: Date;
  updatedAt: Date;
}

const TransactionSchema = new Schema<ITransaction>(
  {
    matchId: {
      type: Schema.Types.ObjectId,
      ref: 'Match',
      required: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    gstAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    netAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentMethod: {
      type: String,
      enum: Object.values(PaymentMethod),
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(PaymentStatus),
      default: PaymentStatus.PENDING,
      index: true,
    },
    transactionRef: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    paymentGatewayResponse: {
      type: Schema.Types.Mixed,
    },
    completedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
TransactionSchema.index({ userId: 1, status: 1 });
TransactionSchema.index({ matchId: 1 });
TransactionSchema.index({ transactionRef: 1 });
TransactionSchema.index({ createdAt: -1 });

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
