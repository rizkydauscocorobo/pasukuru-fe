import * as z from "zod";

/**
 * Validation schema for shipping method variation
 */
export const userSchema = z.object({
  id: z.number().optional(),
  // adminId: z.number().optional(),
  groupUserId: z.number().optional(),
  userId: z.number(),
  // isEnabled: z.boolean().optional(),
  // createdAt: z.date().optional(),
  // updatedAt: z.date().optional(),
  // deletedAt: z.date().optional(),
});

/**
 * Validation schema for user group creation/editing
 */
export const formSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(1, "User group name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .trim(),
  about: z.string().trim().optional(),
  users: z
    .array(userSchema)
    .min(1, "At least one user is required")
    .max(50, "Maximum 50 users allowed"),
});

/**
 * Type inference from the schemas
 */
export type FormData = z.infer<typeof formSchema>;

/**
 * Utility function to validate entire category form data
 */
export const validateForm = (data: FormData) => {
  try {
    formSchema.parse(data);
    return { isValid: true, errors: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const fieldErrors: Record<string, string> = {};
      error.issues.forEach((err) => {
        if (err.path.length > 0) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      return { isValid: false, errors: fieldErrors };
    }
    return { isValid: false, errors: { general: "Validation failed" } };
  }
};
