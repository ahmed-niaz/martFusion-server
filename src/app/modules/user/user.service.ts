import status from "http-status";
import { AppError } from "../../errors/app.error";
import { IUser } from "./user.interface";
import { User } from "./user.model";
import * as bcrypt from "bcrypt";

const registerUser = async (userData: IUser) => {
  // Check if the user already exists by email
  const existingUser = await User.isUserExists(userData.email);
  if (existingUser) {
    throw new AppError(status.NOT_ACCEPTABLE, "Email is already registered");
  }

  // built in instance method
  // const userInstance = new User(userData);
  // const result = await userInstance.save();

  // built in statics method.
  const result = await User.create(userData);
  return result;
};

export const userService = {
  registerUser,
};
