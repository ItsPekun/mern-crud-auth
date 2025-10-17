import { z } from "zod";

export const registerSchema = z.object({
  username: z
    .string({
      required_error: "Username is required",
    })
    .min(5)
    .max(20),
  email: z
    .string({
      required_error: "Email is required",
    })
    .email("Invalid email address"),
  password: z
    .string({
      required_error: "Password is required",
    })
    .min(8, "Password must be at least 8 characters long"),
});

export const loginSchema = z.object({
  email: z.string({
    required_error: "Email is required",
  })
  .email("Invalid email address"),
  password: z.string({
    required_error: "Password is required",
  })
  .min(8, "Password must be at least 8 characters long"),
});