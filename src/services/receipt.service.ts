import { EntityManager } from "typeorm";

import { Invoice } from "@/models/invoice.model";
import { Payment } from "@/models/payment.model";
import { ReceiptItem } from "@/models/receipt-item.model";
import { Receipt } from "@/models/receipt.model";
import { ReceiptType } from "@/types/receipt.type";
import { BaseService } from "@/utils/base.service";

export class ReceiptService extends BaseService {
  static async generateReceipt(
    payment: Payment,
    invoice: Invoice,
    manager?: EntityManager
  ): Promise<ReceiptType> {
    const em = manager || this.manager;

    const receipt = await this.__createReceipt(em, payment, invoice);
    const items = await this.__createReceiptItems(em, receipt.id, invoice);

    return {
      ...receipt,
      items,
    };
  }

  private static async __createReceipt(
    manager: EntityManager,
    payment: Payment,
    invoice: Invoice
  ): Promise<Receipt> {
    const receiptNumber = this.__generateReceiptNumber();

    const receipt = manager.create(Receipt, {
      paymentId: payment.id,
      receiptDate: new Date(),
      receiptNumber,
      remainingBalance: Number(invoice.outstandingAmount),
      totalPaid: Number(payment.amount),
    });

    return await manager.save(receipt);
  }

  private static async __createReceiptItems(
    manager: EntityManager,
    receiptId: string,
    invoice: Invoice
  ): Promise<ReceiptItem[]> {
    const items = invoice.items.map((item) => {
      const taxAmount = item.unitPrice * item.quantity * item.taxRate;
      return manager.create(ReceiptItem, {
        receiptId,
        invoiceId: invoice.id,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        taxRate: item.taxRate,
        taxAmount: parseFloat(taxAmount.toFixed(2)),
      });
    });

    return await manager.save(items);
  }

  private static __generateReceiptNumber(): string {
    return `${Date.now()}`;
  }
}
