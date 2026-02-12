import mongoose, { Document as MongooseDocument, Schema } from 'mongoose';
import { DocumentType, DocumentStatus } from '@ghoose/types';

export interface IDocument extends MongooseDocument {
  userId: mongoose.Types.ObjectId;
  type: DocumentType;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
  status: DocumentStatus;
  verifiedBy?: mongoose.Types.ObjectId;
  verifiedAt?: Date;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

const DocumentSchema = new Schema<IDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: Object.values(DocumentType),
      required: true,
      index: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    fileUrl: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
      required: true,
    },
    mimeType: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(DocumentStatus),
      default: DocumentStatus.UPLOADED,
      index: true,
    },
    verifiedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: {
      type: Date,
    },
    metadata: {
      type: Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
DocumentSchema.index({ userId: 1, type: 1 });
DocumentSchema.index({ status: 1 });
DocumentSchema.index({ createdAt: -1 });

export default mongoose.model<IDocument>('Document', DocumentSchema);
