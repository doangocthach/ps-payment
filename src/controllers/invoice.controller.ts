import { Request, Response } from "express";
import { InvoiceService } from "@/services";
import { CreateInvoiceType } from "@/types/invoice.type";

export class InvoiceController {
  static async createInvoice(req: Request, res: Response): Promise<void> {
    try {
      const invoiceId = await InvoiceService.createInvoice(req.body as CreateInvoiceType);
      res.status(200).json({ id: invoiceId });
    } catch (error: any) {
      res.status(error?.statusCode || 500).json({
        error: error?.message || "Internal Server Error",
        statusCode: error?.statusCode || 500,
      });
    }
  }

  static async getInvoiceById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const invoice = await InvoiceService.getInvoiceById(id);
      res.json(invoice);
    } catch (error: any) {
      res.status(error?.statusCode || 500).json({
        error: error?.message || "Internal Server Error",
        statusCode: error?.statusCode || 500,
      });
    }
  }
}

