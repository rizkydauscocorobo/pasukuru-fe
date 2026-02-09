import * as z from "zod";

/**
 * Validation schema for category creation/editing
 */
export const categoryFormSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(1, "Category name is required")
    .min(2, "Category name must be at least 2 characters")
    .max(100, "Category name must not exceed 100 characters")
    .trim(),
  sortNo: z
    .number({
      error: "Sort number must be a valid number",
    })
    .int("Sort number must be an integer")
    .min(0, "Sort number must be 0 or greater")
    .max(9999, "Sort number must not exceed 9999"),
});

/**
 * Type inference from the schema
 */
export type CategoryFormData = z.infer<typeof categoryFormSchema>;

/**
 * Validation schema for category name field only
 */
export const categoryNameSchema = z
  .string()
  .min(1, "Category name is required")
  .min(2, "Category name must be at least 2 characters")
  .max(100, "Category name must not exceed 100 characters")
  .trim();

/**
 * Validation schema for sort number field only
 */
export const categorySortNoSchema = z
  .number({
    error: "Sort number must be a valid number",
  })
  .int("Sort number must be an integer")
  .min(0, "Sort number must be 0 or greater")
  .max(9999, "Sort number must not exceed 9999");

/**
 * Utility function to validate category name
 */
export const validateCategoryName = (name: string) => {
  try {
    categoryNameSchema.parse(name);
    return { isValid: true, error: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        isValid: false,
        error: error.issues[0]?.message || "Invalid name",
      };
    }
    return { isValid: false, error: "Invalid name" };
  }
};

/**
 * Utility function to validate sort number
 */
export const validateSortNumber = (sortNo: number) => {
  try {
    categorySortNoSchema.parse(sortNo);
    return { isValid: true, error: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        isValid: false,
        error: error.issues[0]?.message || "Invalid sort number",
      };
    }
    return { isValid: false, error: "Invalid sort number" };
  }
};

/**
 * Utility function to validate entire category form data
 */
export const validateCategoryForm = (data: CategoryFormData) => {
  try {
    categoryFormSchema.parse(data);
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

/**
 * Transform string input to number for sort field
 */
export const transformSortNumber = (value: string | number): number => {
  if (typeof value === "number") return value;
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? 0 : parsed;
};
