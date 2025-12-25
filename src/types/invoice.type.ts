import z from "zod";

import {
  createInvoiceSchema,
  InvoiceItemSchema,
  InvoiceSchema,
} from "@/schemas/invoice.schema";

export enum InvoiceStatus {
  OPEN = "OPEN",
  PARTIALLY_PAID = "PARTIALLY_PAID",
  PAID = "PAID",
}

export type InvoiceItemType = z.infer<typeof InvoiceItemSchema>;

export type InvoiceType = z.infer<typeof InvoiceSchema>;

export type InvoiceTotalResult = {
  subTotal: number;
  totalTax: number;
  totalAmount: number;
};

export type CreateInvoiceType = z.infer<typeof createInvoiceSchema>;
