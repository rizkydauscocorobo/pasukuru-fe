import { emailSchema, passwordSchema } from "@/lib/schema";
import * as z from "zod";

/**
 * Custom File validation schema
 */
const fileSchema = z
  .custom<File>((val) => val instanceof File, {
    message: "Avatar file is required and must be a valid file",
  })
  .refine(
    (file) => file.size <= 5 * 1024 * 1024, // 5MB limit
    {
      message: "File size must be less than 5MB",
    }
  )
  .refine(
    (file) =>
      ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(
        file.type
      ),
    {
      message: "File must be a valid image (JPEG, PNG, GIF, or WebP)",
    }
  );

/**
 * Main form validation schema
 */
export const formSchema = z.object({
  id: z.number().optional(),
  avatarImageFileId: z.number().optional(),
  avatarFile: fileSchema,
  password: passwordSchema,
  email: emailSchema,
  statusTypeId: z
    .number()
    .int("Status Type ID must be an integer")
    .positive("Status Type ID must be a positive number"),
  isMailNotifyEnabled: z.boolean().optional(),
  memo: z.string().max(500, "Memo must be less than 500 characters").optional(),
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
