import { userService } from "./user.service";
import status from "http-status";
import { sendResponse } from "../../utils/send.response";
import catchAsync from "../../utils/catch.async";

const registerUser = catchAsync(async (req, res) => {
  const user = req.body;
  // console.log("user data", user);
  const result = await userService.registerUser(user);

  sendResponse(res, {
    statusCode: status.OK,
    success: true,
    message: "user is created",
    data: result,
  });
});

// const registerUser = catchAsync(async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const user = req.body;

//     const result = await userService.registerUser(user);

// res.status(status.OK).json({
//   success: true,
//   message: "user is created",
//   data: result,
// });

//     sendResponse(res, {
//       statusCode: status.OK,
//       success: true,
//       message: "user is created",
//       data: result,
//     });
//   } catch (e) {
//     next(e);
//   }
// })

export const userController = {
  registerUser,
};
