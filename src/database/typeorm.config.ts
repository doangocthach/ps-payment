import { DataSource } from "typeorm";

export const dataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT ?? 5436),
  username: process.env.DB_USERNAME || "sa",
  password: process.env.DB_PASSWORD || "12345",
  database: process.env.DB_DATABASE || "ps_payment_db",
  synchronize: false,
  logging: process.env.DB_LOGGING === "true",
  entities: ["src/models/*.model.{ts,js}"],
  migrations: ["src/database/migrations/*.{ts,js}"],
  extra: {
    trustServerCertificate: true,
  },
  connectTimeoutMS: 30000,
});
