/**
 * Custom error classes
 */

/**
 * Base application error class
 */
export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(
    message: string,
    statusCode: number = 500,
    isOperational: boolean = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error for resource not found scenarios (404)
 */
export class NotFoundError extends AppError {
  constructor(resource: string, identifier?: string) {
    const message = identifier
      ? `${resource} with identifier ${identifier} not found`
      : `${resource} not found`;
    super(message, 404);
  }
}

/**
 * Error for validation failures (400)
 */
export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400);
  }
}

/**
 * Error for business logic violations (422)
 */
export class BusinessLogicError extends AppError {
  constructor(message: string) {
    super(message, 422);
  }
}

/**
 * Error for payment processing failures (402)
 */
export class PaymentError extends AppError {
  constructor(message: string) {
    super(message, 402);
  }
}

