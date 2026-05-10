import * as z from "zod";


export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("Name is required.")
      .min(3, "Name must be at least 3 characters.")
      .max(20, "Name is too long."),
    email: z
    .string()
    .nonempty("Email is required.")
    .email("Please enter a valid email address."),
    phone: z
      .string()
      .regex(
        /^01[0125][0-9]{8}$/,
        "Please enter a valid Egyptian phone number.",
      ),
    password: z
    .string()
    .nonempty("Password is required.")
    .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,"1)At least 8 characters, one letter, and one number")
    .min(8, "Password must be at least 8 characters."),
    rePassword: z.string()
    .nonempty("Confirm password is required.")
    .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,"1)At least 8 characters, one letter, and one number")
    .min(8, "Password must be at least 8 characters.")
  })
  .refine((value) => value.password === value.rePassword, {
    error: "Passwords don't match",
    path: ["rePassword"],
  });
