import { z } from "zod";
import { UserRole } from "./user.interface";

const userValidationSchema = z.object({
  body: z.object({
    name: z
      .string()
      .min(2, "Name must be between 2 and 50 characters")
      .max(50, "Name must be between 2 and 50 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    role: z.enum([UserRole.USER, UserRole.ADMIN]).default(UserRole.USER),
  }),
});

export const userValidation = {
  userValidationSchema,
};
