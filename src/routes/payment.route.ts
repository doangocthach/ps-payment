import { Router } from "express";
import validate from "express-zod-safe";

import { processPaymentSchema } from "@/schemas/payment.schema";
import { PaymentController } from "@/controllers";

export const paymentRouter = Router();

paymentRouter.post(
  "/process",
  validate({ body: processPaymentSchema }),
  PaymentController.processPayment
);

