import z from 'zod'

import { ReceiptItemSchema, ReceiptSchema } from '@/schemas/receipt.schema'

export type ReceiptItemType = z.infer<typeof ReceiptItemSchema>

export type ReceiptType = z.infer<typeof ReceiptSchema>

