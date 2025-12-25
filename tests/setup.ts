import 'reflect-metadata';

// Mock environment variables
process.env.NODE_ENV = 'test';
process.env.DB_HOST = process.env.DB_HOST || 'localhost';
process.env.DB_PORT = process.env.DB_PORT || '5436';
process.env.DB_USERNAME = process.env.DB_USERNAME || 'sa';
process.env.DB_PASSWORD = process.env.DB_PASSWORD || '12345';
process.env.DB_DATABASE = process.env.DB_DATABASE || 'ps_payment_db';
process.env.PORT = '8080';
process.env.DB_LOGGING = 'false';

