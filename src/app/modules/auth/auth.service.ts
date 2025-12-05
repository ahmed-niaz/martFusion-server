import { IAuth } from "./auth.interface";

const loginUser = async (payload: IAuth) => {
  console.log(payload);
};

export const authService = {
  loginUser,
};
