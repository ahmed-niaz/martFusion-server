import { User } from "../user/user.model";
import { IAuth } from "./auth.interface";

const loginUser = async (payload: IAuth) => {
  const user = await User.find();
  // if (!user) {
  //   throw new Error("Authentication failed: User not found");
  // }
  console.log(user);
  console.log(payload);
};

export const authService = {
  loginUser,
};
