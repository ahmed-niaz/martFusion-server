import { model, Model, Schema } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  hasShop: boolean;
  lastLogin: Date;
  isActive: boolean;
  otpToken?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Enum for User Roles
export enum UserRole {
  ADMIN = "admin",
  USER = "user",
}

// Static methods (methods on the Model)
export interface IUserModel extends Model<IUser> {
  isUserExists(email: string): Promise<IUser | null>;
  isPasswordMatched(
    plainTextPassword: string,
    hashedPassword: string
  ): Promise<boolean>;
}
