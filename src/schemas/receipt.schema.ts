import z from 'zod'

export const ReceiptItemSchema = z.object({
  id: z.uuid({ message: 'Receipt item ID must be a valid UUID' }),
  receiptId: z.uuid({ message: 'Receipt ID must be a valid UUID' }),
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

export const ReceiptSchema = z.object({
  id: z.uuid({ message: 'Receipt ID must be a valid UUID' }),
  paymentId: z.uuid({ message: 'Payment ID must be a valid UUID' }),
  receiptNumber: z
    .string({ message: 'Receipt number is required' })
    .min(1, { message: 'Receipt number cannot be empty' }),
  receiptDate: z.coerce.date({ message: 'Receipt date must be a valid date' }),
  totalPaid: z
    .number({ message: 'Total paid is required' })
    .min(0, { message: 'Total paid must be greater than or equal to 0' }),
  remainingBalance: z
    .number({ message: 'Remaining balance is required' })
    .min(0, { message: 'Remaining balance must be greater than or equal to 0' }),
  items: z.array(ReceiptItemSchema).default([]),
})

