import request from "supertest";
import { app } from "@/app";
import { initServices } from "@/services";
import {
  initializeTestDatabase,
  closeTestDatabase,
  cleanDatabase,
  getTestDataSource,
} from "../helpers/test-db.setup";
import { PaymentMethod } from "@/types/payment.type";

describe("Payment Routes", () => {
  beforeAll(async () => {
    await initializeTestDatabase();
    const dataSource = getTestDataSource();
    initServices(dataSource.manager);
  });

  afterAll(async () => {
    await closeTestDatabase();
  });

  describe("POST /api/payment/process", () => {
    let invoiceId: string;
    let totalAmount: number;

    beforeEach(async () => {
      await cleanDatabase();

      const createResponse = await request(app)
        .post("/api/invoice/create")
        .send({
          items: [
            {
              description: "Test Product",
              quantity: 2,
              unitPrice: 100.0,
            },
          ],
        })
        .expect(200);

      invoiceId = createResponse.body.id;
      totalAmount = Number(createResponse.body.totalAmount);
    });

    it("should process a payment successfully", async () => {
      const response = await request(app)
        .post("/api/payment/process")
        .send({
          invoiceId,
          amount: 50.0,
          paymentMethod: PaymentMethod.CASH,
        })
        .expect(200);

      expect(response.body).toMatchObject({
        paymentId: expect.any(String),
        receiptId: expect.any(String),
        status: "COMPLETED",
      });
    });

    it("should process a payment with BANK_TRANSFER method", async () => {
      const response = await request(app)
        .post("/api/payment/process")
        .send({
          invoiceId,
          amount: 50.0,
          paymentMethod: PaymentMethod.BANK_TRANSFER,
        })
        .expect(200);

      expect(response.body.status).toBe("PROCESSING");
      expect(response.body.paymentId).toBeDefined();
      expect(response.body.receiptId).toBeDefined();
    });

    it("should update invoice status and outstanding amount", async () => {
      await request(app)
        .post("/api/payment/process")
        .send({
          invoiceId,
          amount: 50.0,
          paymentMethod: PaymentMethod.CASH,
        })
        .expect(200);

      const invoiceResponse = await request(app)
        .get(`/api/invoice/${invoiceId}`)
        .expect(200);

      expect(Number(invoiceResponse.body.outstandingAmount)).toBeCloseTo(
        totalAmount - 50.0,
        2
      );
      expect(invoiceResponse.body.status).toBe("PARTIALLY_PAID");
    });

    it("should mark invoice as PAID when payment equals total amount", async () => {
      await request(app)
        .post("/api/payment/process")
        .send({
          invoiceId,
          amount: totalAmount,
          paymentMethod: PaymentMethod.CASH,
        })
        .expect(200);

      const invoiceResponse = await request(app)
        .get(`/api/invoice/${invoiceId}`)
        .expect(200);

      expect(invoiceResponse.body.status).toBe("PAID");
      expect(Number(invoiceResponse.body.outstandingAmount)).toBe(0);
    });

    it("should return 422 when payment amount exceeds outstanding", async () => {
      const response = await request(app)
        .post("/api/payment/process")
        .send({
          invoiceId,
          amount: totalAmount + 100.0,
          paymentMethod: PaymentMethod.CASH,
        })
        .expect(422);

      expect(response.body).toMatchObject({
        error: expect.stringContaining("exceeds"),
        statusCode: 422,
      });
    });

    it("should return 422 when invoice already paid", async () => {
      await request(app)
        .post("/api/payment/process")
        .send({
          invoiceId,
          amount: totalAmount,
          paymentMethod: PaymentMethod.CASH,
        })
        .expect(200);

      const response = await request(app)
        .post("/api/payment/process")
        .send({
          invoiceId,
          amount: 50.0,
          paymentMethod: PaymentMethod.CASH,
        })
        .expect(422);

      expect(response.body).toMatchObject({
        error: expect.stringContaining("already fully paid"),
        statusCode: 422,
      });
    });
  });
});
