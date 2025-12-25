import { Router } from "express";
import validate from "express-zod-safe";

import { createInvoiceSchema } from "@/schemas/invoice.schema";
import { InvoiceController } from "@/controllers";

export const invoiceRouter = Router();

invoiceRouter.post(
  "/create",
  validate({ body: createInvoiceSchema }),
  InvoiceController.createInvoice
);

invoiceRouter.get("/:id", InvoiceController.getInvoiceById);

