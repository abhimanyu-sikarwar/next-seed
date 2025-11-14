import mongoose, { Document, Schema } from 'mongoose';
import { ServiceCategory } from '@ghoose/types';

export interface IService extends Document {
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

const ServiceSchema = new Schema<IService>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    category: {
      type: String,
      enum: Object.values(ServiceCategory),
      required: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
    },
    baseProcessingTime: {
      type: Number,
      required: true,
      min: 1,
    },
    standardFee: {
      type: Number,
      required: true,
      min: 0,
    },
    requiredDocuments: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
ServiceSchema.index({ name: 1 });
ServiceSchema.index({ category: 1, isActive: 1 });

export default mongoose.model<IService>('Service', ServiceSchema);
