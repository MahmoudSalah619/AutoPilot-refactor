import { z } from "zod";

export const userSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
});

export const vehicleSchema = z.object({
  id: z.string().uuid(),
  nickname: z.string().max(20, "Nickname must be under 20 characters").optional(),
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  year: z.number().min(1900).max(new Date().getFullYear()),
  licensePlate: z.string().min(1, "License plate is required"),
  mileage: z.number().min(0, "Mileage must be a positive number"),
  carImage: z.string().optional(), // Base64
  isPrimary: z.boolean(),
});

export type User = z.infer<typeof userSchema>;
export type Vehicle = z.infer<typeof vehicleSchema>;
