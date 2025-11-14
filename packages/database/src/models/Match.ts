import mongoose, { Document, Schema } from 'mongoose';
import { MatchStatus } from '@ghoose/types';

export interface IMatch extends Document {
  bidId: mongoose.Types.ObjectId;
  askId: mongoose.Types.ObjectId;
  serviceId: mongoose.Types.ObjectId;
  agreedAmount: number;
  agreedTimeline: number;
  status: MatchStatus;
  createdAt: Date;
  completedAt?: Date;
  updatedAt: Date;
}

const MatchSchema = new Schema<IMatch>(
  {
    bidId: {
      type: Schema.Types.ObjectId,
      ref: 'Bid',
      required: true,
      index: true,
    },
    askId: {
      type: Schema.Types.ObjectId,
      ref: 'Ask',
      required: true,
      index: true,
    },
    serviceId: {
      type: Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
      index: true,
    },
    agreedAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    agreedTimeline: {
      type: Number,
      required: true,
      min: 1,
    },
    status: {
      type: String,
      enum: Object.values(MatchStatus),
      default: MatchStatus.PENDING_PAYMENT,
      index: true,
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
MatchSchema.index({ bidId: 1, askId: 1 }, { unique: true });
MatchSchema.index({ status: 1 });
MatchSchema.index({ createdAt: -1 });

export default mongoose.model<IMatch>('Match', MatchSchema);
