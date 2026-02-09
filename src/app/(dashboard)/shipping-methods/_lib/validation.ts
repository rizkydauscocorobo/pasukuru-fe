import * as z from "zod";

/**
 * Validation schema for shipping method variation
 */
export const variationSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(1, "Variation name is required")
    .min(2, "Variation name must be at least 2 characters")
    .max(100, "Variation name must not exceed 100 characters")
    .trim(),
  price: z
    .number()
    .min(0, "Price must be a positive number")
    .max(999999999, "Price must not exceed 999,999,999"),
});

/**
 * Validation schema for shipping method creation/editing
 */
export const formSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(1, "Shipping method name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .trim(),
  variations: z
    .array(variationSchema)
    .min(1, "At least one variation is required")
    .max(50, "Maximum 50 variations allowed"),
});

/**
 * Type inference from the schemas
 */
export type VariationData = z.infer<typeof variationSchema>;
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
