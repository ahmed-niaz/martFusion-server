import status from "http-status";
import { AppError } from "../../errors/app.error";
import { User } from "../user/user.model";
import { IAuth } from "./auth.interface";

const loginUser = async (payload: IAuth) => {
  const isUserExists = await User.isUserExists(String(payload?.email));
  if (!isUserExists) {
    throw new AppError(
      status.UNAUTHORIZED,
      "User not found or invalid credentials"
    );
  }

  // user is active or not
  const isActive = isUserExists?.isActive;
  if (!isActive) {
    throw new AppError(
      status.BAD_REQUEST,
      "User not active or invalid credentials"
    );
  }

  // check is the password correct.
  // const isPasswordMatched = await bcrypt.compare(
  //   String(payload?.password),
  //   String(isUserExists?.password)
  // );
  // console.log("is password matched", isPasswordMatched);

  const plainTextPassword = payload?.password;
  const hashedPassword = isUserExists?.password;

  const isPasswordMatched = await User.isPasswordMatched(
    String(plainTextPassword),
    hashedPassword
  );
  if (!isPasswordMatched) {
    throw new AppError(status.FORBIDDEN, "password is not valid");
  }
};

export const authService = {
  loginUser,
};
