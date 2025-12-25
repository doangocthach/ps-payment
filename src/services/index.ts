import { EntityManager } from 'typeorm'

import { InvoiceService } from './invoice.service'
import { PaymentService } from './payment.service'
import { ReceiptService } from './receipt.service'

export { InvoiceService, PaymentService, ReceiptService }

export const initServices = (entityManager: EntityManager) => {
  InvoiceService.setManager(entityManager)
  PaymentService.setManager(entityManager)
  ReceiptService.setManager(entityManager)
}
