import { z } from "zod";

export const userValidation = z.object({
    name: z.string().min(1, "Visitor Type is required"),
    employeeId: z.string().min(1, "Employee ID is required"),
    email: z.string().email("Invalid email").min(1, "Email is required"),
    phoneNumber: z
        .string()
        .length(10, "Phone Number must be exactly 10 digits")
        .regex(/^\d+$/, "Phone Number must contain only numbers"),
    role: z.string().min(1, "Role is required"),
});
