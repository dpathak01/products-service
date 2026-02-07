// src/modules/auth/auth.model.ts
import mongoose, { Schema, type InferSchemaType } from 'mongoose';
import type { Role } from './auth.types.js';

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ['USER', 'ADMIN'],
      default: 'USER'
    },
    refreshToken: {
      type: String
    }
  },
  { timestamps: true }
);

/**
 * Infer correct TypeScript type from schema
 */
export type UserDocument = InferSchemaType<typeof userSchema> & {
  role: Role;
};

export const UserModel = mongoose.model<UserDocument>(
  'User',
  userSchema
);
