import { InvoiceItem } from "@/models/invoice-item.model";
import { Invoice } from "@/models/invoice.model";
import { Payment } from "@/models/payment.model";
import { InvoiceStatus } from "@/types/invoice.type";
import {
  PaymentMethod,
  PaymentResult,
  PaymentStatus,
} from "@/types/payment.type";
import {
  BusinessLogicError,
  PaymentError,
  ValidationError,
} from "@/utils/error";
import { ReceiptService } from "./receipt.service";
import { BaseService } from "@/utils/base.service";

export class PaymentService extends BaseService {
  static async processPayment(
    invoiceId: string,
    amount: number,
    method: PaymentMethod
  ): Promise<PaymentResult> {
    return await this.manager.transaction(async (manager) => {
      const invoice = await this.__getInvoiceWithLock(manager, invoiceId);
      this.__validatePayment(invoice, amount);

      this.__updateInvoiceStatus(invoice, amount);
      await manager.save(invoice);

      const payment = await this.__createPayment(manager, invoice.id, amount, method);
      const receipt = await ReceiptService.generateReceipt(payment, invoice, manager);

      return {
        paymentId: payment.id,
        receiptId: receipt.id,
        status: payment.status,
      };
    });
  }

  private static async __getInvoiceWithLock(manager: any, invoiceId: string): Promise<Invoice> {
    const invoice = await manager
      .createQueryBuilder(Invoice, "invoice")
      .where("invoice.id = :id", { id: invoiceId })
      .andWhere("invoice.deletedAt IS NULL")
      .setLock("pessimistic_write")
      .getOne();

    if (!invoice) {
      throw new ValidationError(`Invoice with ID ${invoiceId} not found`);
    }

    // Cannot join items in the same query with lock, so, get it here
    const items = await manager.find(InvoiceItem, {
      where: { invoiceId },
    });
    invoice.items = items;

    return invoice;
  }

  private static __validatePayment(invoice: Invoice, amount: number): void {
    const outstanding = Number(invoice.outstandingAmount);

    if (invoice.status === InvoiceStatus.PAID && outstanding === 0) {
      throw new BusinessLogicError("Invoice is already fully paid");
    }

    if (amount > outstanding) {
      throw new BusinessLogicError(
        `Payment amount (${amount}) exceeds outstanding amount (${outstanding})`
      );
    }
  }

  private static __updateInvoiceStatus(invoice: Invoice, amount: number): void {
    const outstanding = Number(invoice.outstandingAmount);
    const newOutstanding = parseFloat((outstanding - amount).toFixed(2));

    invoice.outstandingAmount = newOutstanding <= 0 ? 0 : newOutstanding;
    invoice.status = newOutstanding <= 0 ? InvoiceStatus.PAID : InvoiceStatus.PARTIALLY_PAID;
  }

  private static async __createPayment(
    manager: any,
    invoiceId: string,
    amount: number,
    method: PaymentMethod
  ): Promise<Payment> {
    const { status, referenceNumber } = this.__getPaymentDetails(method);

    const payment = manager.create(Payment, {
      invoiceId,
      amount,
      paymentMethod: method,
      status,
      referenceNumber,
      paymentDate: new Date(),
    });

    return await manager.save(payment);
  }

  private static __getPaymentDetails(method: PaymentMethod): {
    status: PaymentStatus;
    referenceNumber: string;
  } {
    const timestamp = Date.now();

    switch (method) {
      case PaymentMethod.CASH:
        return {
          status: PaymentStatus.COMPLETED,
          referenceNumber: `CASH-${timestamp}`,
        };

      case PaymentMethod.BANK_TRANSFER:
        return {
          status: PaymentStatus.PROCESSING,
          referenceNumber: `BT-${timestamp}`,
        };

      default:
        throw new PaymentError(`Unsupported payment method: ${method}`);
    }
  }
}
