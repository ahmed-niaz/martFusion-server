import { IUser } from "./user.interface";
import { User } from "./user.model";

const registerUser = async (user: IUser) => {
  const result = await User.create(user);
  //   console.log("user data-server", user);
  return result;
};

export const userService = {
  registerUser,
};
