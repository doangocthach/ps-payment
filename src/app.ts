import cors from "cors";
import express from "express";

import { invoiceRouter } from "@/routes/invoice.route";
import { paymentRouter } from "@/routes/payment.route";

const app: express.Express = express();

app.use(cors());

app.use("/api/invoice", invoiceRouter);
app.use("/api/payment", paymentRouter);

export { app };
