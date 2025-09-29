import { z } from "zod";
import dayjs from "dayjs";

export const basicFormSchema = z
  .object({
    visitorName: z.string().min(1, "Visitor Name is required").optional(),
    phoneNumber: z
      .string()
   .optional(),

    email: z.string().email("Invalid email").optional().or(z.literal("")),
    numberOfAccompanyingVisitors: z
      .string().optional(),
      badgeNumber: z
      .string()
      .optional()
      .refine((val) => !val || !isNaN(Number(val)), { message: "Badge Number must be a valid number" })
      .transform((val) => (val ? Number(val) : undefined))
      .refine((num) => num === undefined || num >= 1, { message: "Badge Number must be at least 1" }),
    
    
    checkInTime: z.string().min(1, "Check-in Time is required"),
    checkOutTime: z
      .string()
      .min(1, "Check-out Time is required")
      .or(z.literal("").optional()),
  })
  .superRefine((data, ctx) => {
    if (data.checkInTime && data.checkOutTime) {
      const checkIn = dayjs(data.checkInTime);
      const checkOut = dayjs(data.checkOutTime);

      if (checkOut.isBefore(checkIn)) {
        ctx.addIssue({
          code: "custom",
          path: ["checkOutTime"],
          message: "Check-out Time must be after Check-in Time",
        });
      }
    }
  });


export const visitorFormSchema = z
  .object({
    visitorType: z.string().min(1, "Visitor Type required")
      .or(z.literal("").optional()),
    visitorAddressOrCompany: z.string().or(z.literal("").optional()),
    purposeOfVisit: z.string().or(z.literal("")),
    whomToMeet: z.string().or(z.literal("")),
    visitorTypeOther: z.string().or(z.literal("")),
    purposeOfVisitOther: z.string().or(z.literal("")),
  })


export const detailsFormSchema = z
  .object({
    department: z.string().or(z.literal("")),
    departmentOther: z.string().or(z.literal("")),
    subDepartment: z.string().or(z.literal("")),
  })
  export const candidateFormFormSchema = z
  .object({
    visitorName: z.string().min(1, "Visitor Name is required").optional(),
  })



