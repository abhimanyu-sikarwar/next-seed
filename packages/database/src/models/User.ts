import mongoose, { Document, Schema } from 'mongoose';
import { UserRole } from '@ghoose/types';

export interface IUser extends Document {
  email: string;
  password: string;
  role: UserRole;
  aadhaarNumber?: string;
  name: string;
  mobile: string;
  isVerified: boolean;
  isActive: boolean;

  // Citizen specific
  address?: {
    street: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
  };
  panNumber?: string;
  trustScore: number;

  // Official specific
  employeeId?: string;
  department?: string;
  designation?: string;
  jurisdiction?: string[];
  servicesOffered?: string[];
  integrityIndex?: number;
  teamMembers?: string[];

  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: Object.values(UserRole),
      required: true,
      default: UserRole.CITIZEN,
    },
    aadhaarNumber: {
      type: String,
      sparse: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: true,
      unique: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },

    // Citizen specific fields
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String,
      country: { type: String, default: 'India' },
    },
    panNumber: {
      type: String,
      sparse: true,
    },
    trustScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // Official specific fields
    employeeId: {
      type: String,
      sparse: true,
      unique: true,
    },
    department: String,
    designation: String,
    jurisdiction: [String],
    servicesOffered: [{ type: Schema.Types.ObjectId, ref: 'Service' }],
    integrityIndex: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    teamMembers: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  {
    timestamps: true,
  }
);

// Indexes
UserSchema.index({ email: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ isActive: 1 });
UserSchema.index({ employeeId: 1 }, { sparse: true });

// Don't return password in JSON
UserSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export default mongoose.model<IUser>('User', UserSchema);
