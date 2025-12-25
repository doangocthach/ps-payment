import request from "supertest";
import { app } from "@/app";
import { initServices } from "@/services";
import {
  initializeTestDatabase,
  closeTestDatabase,
  cleanDatabase,
  getTestDataSource,
} from "../helpers/test-db.setup";

describe("Invoice Routes", () => {
  beforeAll(async () => {
    await initializeTestDatabase();
    const dataSource = getTestDataSource();
    initServices(dataSource.manager);
  });

  afterAll(async () => {
    await closeTestDatabase();
  });

  beforeEach(async () => {
    await cleanDatabase();
  });

  describe("POST /api/invoice/create", () => {
    const validPayload = {
      items: [
        {
          description: "Product A",
          quantity: 2,
          unitPrice: 100.0,
        },
        {
          description: "Product B",
          quantity: 1,
          unitPrice: 50.0,
        },
      ],
    };

    it("should create an invoice successfully", async () => {
      const response = await request(app)
        .post("/api/invoice/create")
        .send(validPayload)
        .expect(200);

      expect(response.body).toMatchObject({
        id: expect.any(String),
      });
      expect(response.body.id).toBeTruthy();
    });
  });

  describe("GET /api/invoice/:id", () => {
    let invoiceId: string;

    beforeEach(async () => {
      const createResponse = await request(app)
        .post("/api/invoice/create")
        .send({
          items: [
            {
              description: "Test Product",
              quantity: 1,
              unitPrice: 100.0,
            },
          ],
        })
        .expect(200);

      invoiceId = createResponse.body.id;
    });

    it("should get an invoice by ID successfully", async () => {
      const response = await request(app)
        .get(`/api/invoice/${invoiceId}`)
        .expect(200);

      expect(response.body).toMatchObject({
        id: invoiceId,
        invoiceNumber: expect.stringMatching(/^\d+$/),
        status: "OPEN",
      });
      expect(Number(response.body.totalAmount)).toBeGreaterThan(0);
      expect(response.body.items).toBeDefined();
    });

    it("should return 404 when invoice not found", async () => {
      const response = await request(app)
        .get(`/api/invoice/123e4567-e89b-12d3-a456-426614174999`)
        .expect(404);

      expect(response.body).toMatchObject({
        error: expect.stringContaining("Invoice"),
        statusCode: 404,
      });
    });
  });
});
