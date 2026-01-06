import { z } from "zod";

export const registerSchema = z.object({ // Removed the extra .zod
  fullName: z.string().min(2, "Full name is required"),
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  address: z.string().min(5, "Address is required"),
  gender: z.enum(["male", "female"]),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({ // Removed the extra .zod
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});