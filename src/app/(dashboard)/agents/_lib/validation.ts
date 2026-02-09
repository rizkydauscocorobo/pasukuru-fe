import { emailSchema, passwordSchema } from "@/lib/schema";
import * as z from "zod";

/**
 * Main form validation schema
 */
export const formSchema = z.object({
  id: z.number().optional(),
  name: z
    .string()
    .min(1, "Name is required")
    .max(255, "Name must be less than 255 characters"),
  depthNumber: z
    .number()
    .int("Depth number must be an integer")
    .min(0, "Depth number must be non-negative")
    .optional(),
  email: emailSchema,
  password: passwordSchema,
  tel: z.string().optional(),
  address: z.string().optional(),
  memberId: z.number().optional(),
  parentAgentId: z.number().optional(),
  // avatarImageFileId: z
  //   .number()
  //   .int("Avatar Image File ID must be an integer")
  //   .positive("Avatar Image File ID must be a positive number")
  //   .nullable()
  //   .optional(),
  managerName: z
    .string()
    .min(1, "Manager name is required")
    .max(255, "Manager name must be less than 255 characters"),
  bankName: z
    .string()
    .min(1, "Bank name is required")
    .max(255, "Bank name must be less than 255 characters"),
  bankBranchName: z
    .string()
    .min(1, "Bank branch name is required")
    .max(255, "Bank branch name must be less than 255 characters"),
  bankType: z
    .string()
    .min(1, "Bank type is required")
    .max(100, "Bank type must be less than 100 characters"),
  bankNumber: z
    .string()
    .min(1, "Bank number is required")
    .max(50, "Bank number must be less than 50 characters"),
  bankUserName: z
    .string()
    .min(1, "Bank user name is required")
    .max(255, "Bank user name must be less than 255 characters"),
  bonusSettingEnabled: z
    .number()
    .int("Bonus setting must be an integer")
    .min(0, "Bonus setting must be 0 or 1")
    .max(1, "Bonus setting must be 0 or 1"),
  statusTypeId: z.number().int("Status Type ID must be an integer"),
  gtag: z.string().optional(),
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
