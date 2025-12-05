import { z } from "zod";
import { UserRole } from "./user.interface";

const userValidationSchema = z.object({
  body: z.object({
    name: z
      .string("name is required")
      .min(2, "name must be between 2 and 50 characters")
      .max(50, "name must be between 2 and 50 characters"),
    email: z.string().email("invalid email address"),
    password: z
      .string("password confirmation is required")
      .min(8, "password must be 8 characters"),
    role: z.enum([UserRole.USER, UserRole.ADMIN]).default(UserRole.USER),
  }),
});

export const userValidation = {
  userValidationSchema,
};
