import { DataSource } from 'typeorm';
import { join } from 'path';

let testDataSource: DataSource;

export const createTestDataSource = (): DataSource => {
  const rootDir = process.cwd();
  const databaseDir = join(rootDir, 'src', 'database');

  return new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT ?? 5436),
    username: process.env.DB_USERNAME || 'sa',
    password: process.env.DB_PASSWORD || '12345',
    database: process.env.DB_DATABASE || 'ps_payment_db',
    synchronize: false,
    logging: false,
    entities: [join(databaseDir, 'entities/*.entity.{ts,js}')],
    migrations: [join(databaseDir, 'migrations/*.{ts,js}')],
    extra: {
      trustServerCertificate: true,
    },
  });
};

export const initializeTestDatabase = async (): Promise<DataSource> => {
  if (testDataSource?.isInitialized) {
    return testDataSource;
  }

  testDataSource = createTestDataSource();
  await testDataSource.initialize();
  return testDataSource;
};

export const closeTestDatabase = async (): Promise<void> => {
  if (testDataSource?.isInitialized) {
    await testDataSource.destroy();
  }
};

export const getTestDataSource = (): DataSource => {
  if (!testDataSource?.isInitialized) {
    throw new Error('Test database not initialized. Call initializeTestDatabase() first.');
  }
  return testDataSource;
};

export const cleanDatabase = async (): Promise<void> => {
  const dataSource = getTestDataSource();
  const queryRunner = dataSource.createQueryRunner();

  try {
    await queryRunner.connect();
    await queryRunner.startTransaction();

    // Disable foreign key checks temporarily
    await queryRunner.query('SET session_replication_role = replica');

    // Delete all data
    await queryRunner.query('DELETE FROM receipt_item');
    await queryRunner.query('DELETE FROM receipt');
    await queryRunner.query('DELETE FROM payment');
    await queryRunner.query('DELETE FROM invoice_item');
    await queryRunner.query('DELETE FROM invoice');

    // Re-enable foreign key checks
    await queryRunner.query('SET session_replication_role = DEFAULT');

    await queryRunner.commitTransaction();
  } catch (error) {
    await queryRunner.rollbackTransaction();
    throw error;
  } finally {
    await queryRunner.release();
  }
};

