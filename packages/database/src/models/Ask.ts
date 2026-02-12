import mongoose, { Document, Schema } from 'mongoose';
import { BidStatus } from '@ghoose/types';

export interface IAsk extends Document {
  officialId: mongoose.Types.ObjectId;
  serviceId: mongoose.Types.ObjectId;
  amount: number;
  timeline: number; // in hours
  conditions?: string;
  status: BidStatus;
  matchedBidId?: mongoose.Types.ObjectId;
  isConscientiousObjector: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const AskSchema = new Schema<IAsk>(
  {
    officialId: {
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
    conditions: {
      type: String,
    },
    status: {
      type: String,
      enum: Object.values(BidStatus),
      default: BidStatus.PENDING,
      index: true,
    },
    matchedBidId: {
      type: Schema.Types.ObjectId,
      ref: 'Bid',
    },
    isConscientiousObjector: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
AskSchema.index({ officialId: 1, status: 1 });
AskSchema.index({ serviceId: 1, status: 1 });
AskSchema.index({ isConscientiousObjector: 1 });
AskSchema.index({ createdAt: -1 });

export default mongoose.model<IAsk>('Ask', AskSchema);
