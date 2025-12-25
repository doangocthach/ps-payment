import z from "zod";

import { PaymentMethod, PaymentStatus } from "@/types/payment.type";

export const PaymentSchema = z.object({
  id: z.uuid({ message: "Payment ID must be a valid UUID" }),
  invoiceId: z.uuid({ message: "Invoice ID must be a valid UUID" }),
  paymentMethod: z.enum(Object.values(PaymentMethod) as [string, ...string[]], {
    message: `Payment method is required and must be one of: ${Object.values(PaymentMethod).join(", ")}`,
  }),
  amount: z
    .number({ message: "Payment amount is required" })
    .min(0, { message: "Payment amount must be greater than or equal to 0" }),
  paymentDate: z.coerce.date({ message: "Payment date must be a valid date" }),
  referenceNumber: z
    .string({ message: "Reference number is required" })
    .min(1, { message: "Reference number cannot be empty" })
    .max(100, { message: "Reference number must not exceed 100 characters" }),
  status: z.enum(Object.values(PaymentStatus), {
    message: `Payment status is required and must be one of: ${Object.values(PaymentStatus).join(", ")}`,
  }),
});

export const processPaymentSchema = PaymentSchema.pick({
  invoiceId: true,
  paymentMethod: true,
  amount: true,
});

