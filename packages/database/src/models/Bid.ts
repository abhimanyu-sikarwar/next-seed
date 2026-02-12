import mongoose, { Document, Schema } from 'mongoose';
import { BidStatus } from '@ghoose/types';

export interface IBid extends Document {
  userId: mongoose.Types.ObjectId;
  serviceId: mongoose.Types.ObjectId;
  amount: number;
  timeline: number; // in hours
  documents: string[];
  status: BidStatus;
  matchedAskId?: mongoose.Types.ObjectId;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BidSchema = new Schema<IBid>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    serviceId: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    timeline: {
      type: Number,
      required: true,
      min: 1,
    },
    documents: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: Object.values(BidStatus),
      default: BidStatus.PENDING,
      index: true,
    },
    matchedAskId: {
      type: Schema.Types.ObjectId,
      ref: 'Ask',
    },
    description: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
BidSchema.index({ userId: 1, status: 1 });
BidSchema.index({ serviceId: 1, status: 1 });
BidSchema.index({ createdAt: -1 });

export default mongoose.model<IBid>('Bid', BidSchema);
