import * as z from "zod";


export const loginSchema = z
  .object({
    email: z
    .string()
    .nonempty("Email is required.")
    .email("Please enter a valid email address."),
    password: z
    .string()
    .nonempty("Password is required.")
    .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,"1)At least 8 characters, one letter, and one number")
    .min(8, "Password must be at least 8 characters."),
    });
