import { z } from "zod";

export const createUserDataSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  username: z.string().trim().min(1, "Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const createUserSchema = createUserDataSchema.extend({
  confirmPassword: z.string().min(1, "Confirm password is required"),
}).refine(
  ({ password, confirmPassword }) => password === confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

export const getUserQuerySchema = z.object({
  id: z.string().trim().regex(/^\d+$/, "ID must be a positive number").optional(),
  page: z.string().trim().regex(/^\d+$/, "Page must be a positive number").optional(),
  limit: z.string().trim().regex(/^\d+$/, "Limit must be a positive number").optional(),
});

export type DataCreateUsers = z.infer<typeof createUserDataSchema>;
export type DataGetUsers = z.infer<typeof getUserQuerySchema>;
