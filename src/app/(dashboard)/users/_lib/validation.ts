import { emailSchema, passwordSchema } from "@/lib/schema";
import * as z from "zod";

/**
 * Validation schema for user creation/editing
 */
export const formSchema = z.object({
  id: z.number().optional(),
  adminId: z.number().optional().nullable(),
  pageId: z.number().optional().nullable(),
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must not exceed 100 characters")
    .trim(),
  nameKana: z.string().optional().nullable(),
  nickname: z.string().optional().nullable(),
  companyName: z.string().optional().nullable(),
  birthDate: z.date().optional().nullable(),
  postCode: z.string().optional().nullable(),
  prefectureId: z.number().optional().nullable(),
  address: z.string().optional().nullable(),
  phone: z.string().optional().nullable(),
  email: emailSchema,
  password: passwordSchema,
  isEnabled: z.boolean().optional().default(true),
  createdAt: z.date().optional().nullable(),
  updatedAt: z.date().optional().nullable(),
  deletedAt: z.date().optional().nullable(),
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
