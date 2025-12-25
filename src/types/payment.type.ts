import z from 'zod'

import { PaymentSchema } from '@/schemas/payment.schema'
import { ReceiptType } from './receipt.type'

export enum PaymentMethod {
  CASH = 'CASH',
  BANK_TRANSFER = 'BANK_TRANSFER',
}

export enum PaymentStatus {
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
}

export type PaymentType = z.infer<typeof PaymentSchema>

export type PaymentResult = {
  paymentId: string
  receiptId: string
  status: PaymentStatus
}

