import * as z from "zod";

/**
 * Validation schema for category creation/editing
 */
export const formSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(1, "Category name is required")
    .min(2, "Category name must be at least 2 characters")
    .max(100, "Category name must not exceed 100 characters")
    .trim(),
  color: z
    .string()
    .min(1, "Color is required")
    .regex(
      /^[0-9A-Fa-f]{6}$/,
      "Color must be a valid 6-digit hex code (without #)"
    )
    .transform((val) => val.toLowerCase()),
  background_color: z
    .string()
    .min(1, "Background color is required")
    .regex(
      /^[0-9A-Fa-f]{6}$/,
      "Background color must be a valid 6-digit hex code (without #)"
    )
    .transform((val) => val.toLowerCase()),
});

/**
 * Type inference from the schema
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
