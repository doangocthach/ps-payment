import { Request, Response } from "express";
import { PaymentService } from "@/services";
import { PaymentMethod } from "@/types/payment.type";

export class PaymentController {
  static async processPayment(req: Request, res: Response): Promise<void> {
    try {
      const { invoiceId, amount, paymentMethod } = req.body;
      const result = await PaymentService.processPayment(
        invoiceId,
        amount,
        paymentMethod as PaymentMethod
      );
      res.status(200).json(result);
    } catch (error: any) {
      res.status(error?.statusCode || 500).json({
        error: error?.message || "Internal Server Error",
        statusCode: error?.statusCode || 500,
      });
    }
  }
}

