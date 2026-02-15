import { z } from "zod";
import { isValidPhone } from "../utils/validators";

export type FieldType = "text" | "email" | "tel";

export type UserField = {
  name: "firstName" | "lastName" | "phone" | "email" | "dob" | (string & {});
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;

  // Table rendering support
  showInTable?: boolean;
  tableLabel?: string;
};

export const userFields: UserField[] = [
  {
    name: "firstName",
    label: "First Name",
    type: "text",
    required: true,
    placeholder: "Enter first name",
    showInTable: true,
    tableLabel: "First Name"
  },
  {
    name: "lastName",
    label: "Last Name",
    type: "text",
    required: true,
    placeholder: "Enter last name",
    showInTable: true,
    tableLabel: "Last Name"
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    required: true,
    placeholder: "10-digit phone number",
    showInTable: true,
    tableLabel: "Phone"
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
    placeholder: "name@example.com",
    showInTable: true,
    tableLabel: "Email"
  },

  // ✅ New field example (Extensibility proof)
  {
    name: "dob",
    label: "Date of Birth",
    type: "text",
    required: false,
    placeholder: "YYYY-MM-DD",
    showInTable: true,
    tableLabel: "DOB"
  }
];

export const userZodSchema = z.object({
  firstName: z.string().trim().min(1, "First Name is required"),
  lastName: z.string().trim().min(1, "Last Name is required"),
  phone: z
    .string()
    .trim()
    .min(1, "Phone Number is required")
    .refine(isValidPhone, "Enter a valid 10-digit phone number"),
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),

  // ✅ Optional field validation
  dob: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), "Use format YYYY-MM-DD")
});

export type UserFormValues = z.infer<typeof userZodSchema>;
