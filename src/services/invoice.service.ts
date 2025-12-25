import { TAX_RATE } from "@/constants";
import { InvoiceItem } from "@/models/invoice-item.model";
import { Invoice } from "@/models/invoice.model";
import {
  CreateInvoiceType,
  InvoiceStatus,
  InvoiceTotalResult,
} from "@/types/invoice.type";
import {
  BusinessLogicError,
  NotFoundError,
  ValidationError,
} from "@/utils/error";
import { BaseService } from "@/utils/base.service";

export class InvoiceService extends BaseService {
  static async getInvoiceById(id: string): Promise<Invoice> {
    if (!id) {
      throw new ValidationError("Invoice ID is required");
    }

    const invoice = await this.manager
      .createQueryBuilder(Invoice, "invoice")
      .leftJoinAndSelect("invoice.items", "items")
      .where("invoice.id = :id", { id })
      .andWhere("invoice.deletedAt IS NULL")
      .getOne();

    if (!invoice) {
      throw new NotFoundError("Invoice", id);
    }

    return invoice;
  }

  static async createInvoice(data: CreateInvoiceType): Promise<string> {
    const totals = this.__calculateTotals(data.items);

    if (totals.totalAmount <= 0) {
      throw new BusinessLogicError("Total amount is not valid");
    }

    return await this.manager.transaction(async (manager) => {
      const invoiceNumber = await this.__generateInvoiceNumber(manager);
      const invoice = await this.__createInvoice(manager, invoiceNumber, totals);
      await this.__createInvoiceItems(manager, invoice.id, data.items);

      return invoice.id;
    });
  }

  private static async __generateInvoiceNumber(manager: any): Promise<string> {
    const lastInvoice = await manager
      .createQueryBuilder(Invoice, "invoice")
      .where("invoice.deletedAt IS NULL")
      .orderBy("invoice.invoiceDate", "DESC")
      .getOne();

    if (!lastInvoice) {
      return "1";
    }

    const lastNumber = parseInt(lastInvoice.invoiceNumber, 10);
    return isNaN(lastNumber) ? `${Date.now()}` : `${lastNumber + 1}`;
  }

  private static async __createInvoice(
    manager: any,
    invoiceNumber: string,
    totals: InvoiceTotalResult
  ): Promise<Invoice> {
    const invoice = manager.create(Invoice, {
      invoiceNumber,
      invoiceDate: new Date(),
      totalAmount: totals.totalAmount,
      totalTax: totals.totalTax,
      outstandingAmount: totals.totalAmount,
      status: InvoiceStatus.OPEN,
    });

    return await manager.save(invoice);
  }

  private static async __createInvoiceItems(
    manager: any,
    invoiceId: string,
    items: CreateInvoiceType["items"]
  ): Promise<void> {
    const invoiceItems = items.map((item) => {
      const taxAmount = item.unitPrice * item.quantity * TAX_RATE;
      return manager.create(InvoiceItem, {
        invoiceId,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        taxRate: TAX_RATE,
        taxAmount: parseFloat(taxAmount.toFixed(2)),
      });
    });

    await manager.save(invoiceItems);
  }

  private static __calculateTotals(items: CreateInvoiceType["items"]): InvoiceTotalResult {
    const subTotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const totalTax = subTotal * TAX_RATE;
    const totalAmount = subTotal + totalTax;

    return {
      subTotal: parseFloat(subTotal.toFixed(2)),
      totalTax: parseFloat(totalTax.toFixed(2)),
      totalAmount: parseFloat(totalAmount.toFixed(2)),
    };
  }
}
