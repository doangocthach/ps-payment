import z from 'zod'

import { InvoiceStatus } from '@/types/invoice.type'

export const InvoiceItemSchema = z.object({
  id: z.uuid({ message: 'Invoice item ID must be a valid UUID' }),
  invoiceId: z.uuid({ message: 'Invoice ID must be a valid UUID' }),
  description: z
    .string({ message: 'Description is required' })
    .min(1, { message: 'Description cannot be empty' })
    .max(255, { message: 'Description must not exceed 255 characters' }),
  quantity: z
    .number({ message: 'Quantity is required' })
    .min(1, { message: 'Quantity must be at least 1' }),
  unitPrice: z
    .number({ message: 'Unit price is required' })
    .min(0, { message: 'Unit price must be greater than or equal to 0' }),
  taxRate: z
    .number({ message: 'Tax rate is required' })
    .min(0, { message: 'Tax rate must be greater than or equal to 0' })
    .max(1, { message: 'Tax rate must be less than or equal to 1' }),
  taxAmount: z
    .number({ message: 'Tax amount is required' })
    .min(0, { message: 'Tax amount must be greater than or equal to 0' }),
})

export const InvoiceSchema = z.object({
  id: z.uuid({ message: 'Invoice ID must be a valid UUID' }),
  invoiceNumber: z
    .string({ message: 'Invoice number is required' })
    .min(1, { message: 'Invoice number cannot be empty' }),
  invoiceDate: z.coerce.date({ message: 'Invoice date must be a valid date' }),
  items: z.array(InvoiceItemSchema).default([]),
  totalAmount: z
    .number({ message: 'Total amount is required' })
    .min(0, { message: 'Total amount must be greater than or equal to 0' }),
  totalTax: z
    .number({ message: 'Total tax is required' })
    .min(0, { message: 'Total tax must be greater than or equal to 0' }),
  outstandingAmount: z
    .number({ message: 'Outstanding amount is required' })
    .min(0, { message: 'Outstanding amount must be greater than or equal to 0' }),
  status: z.enum(Object.values(InvoiceStatus) as [string, ...string[]], {
    message: `Invoice status is required and must be one of: ${Object.values(InvoiceStatus).join(', ')}`,
  }),
})

export const createInvoiceSchema = z.object({
  items: InvoiceItemSchema.pick({
    description: true,
    quantity: true,
    unitPrice: true,
  })
    .array()
    .min(1, { message: 'At least one item is required to create an invoice' }),
})

