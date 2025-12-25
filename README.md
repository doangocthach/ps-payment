# Payment Service

A backend service for managing invoices, processing payments, and generating receipts.

## API Design

### Base URL
```
http://localhost:8080/api
```

### Endpoints

#### Create Invoice
**POST** `/invoice/create`

Creates a new invoice with items. Tax is automatically calculated at 7%.

**Request Body:**
```json
{
  "items": [
    {
      "description": "Product A",
      "quantity": 2,
      "unitPrice": 100.0
    }
  ]
}
```

**Response:** `200 OK`
```json
{
  "id": "uuid"
}
```

#### Get Invoice
**GET** `/invoice/:id`

Retrieves an invoice by ID.

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "invoiceNumber": "1",
  "totalAmount": 214.0,
  "status": "OPEN",
  "items": [...]
}
```

#### Process Payment
**POST** `/payment/process`

Processes a payment for an invoice. Supports partial and full payments.

**Request Body:**
```json
{
  "invoiceId": "uuid",
  "amount": 100.0,
  "paymentMethod": "CASH"
}
```

**Payment Methods:**
- `CASH` - Immediately completed
- `BANK_TRANSFER` - Processing status (simulated)

**Response:** `200 OK`
```json
{
  "payment": {
    "id": "uuid",
    "invoiceId": "uuid",
    "amount": 100.0,
    "paymentMethod": "CASH",
    "status": "COMPLETED",
    "referenceNumber": "CASH-1234567890"
  },
  "receipt": {
    "id": "uuid",
    "paymentId": "uuid",
    "receiptNumber": "1234567890",
    "totalPaid": 100.0,
    "remainingBalance": 114.0,
    "items": [...]
  }
}
```

## ENV Setup

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5436
DB_USERNAME=sa
DB_PASSWORD=12345
DB_DATABASE=ps_payment_db
DB_LOGGING=false

# Server Configuration
PORT=8080
```

### Docker Setup

Start infrastructure services:

```
docker compose -f dev-docker-compose.yml up -d
```

This starts:
- **PostgreSQL** on port 5436

### Database Migrations

Run migrations to set up the database:

```
npm run migration:run
```

## Testing Run

### Run All Tests
```
npm test
```

### Run Tests in Watch Mode
```
npm test:watch
```

### Run Tests with Coverage
```
npm test:coverage
```

## Design Decisions and Trade-offs

### MVC Architecture
- **Decision**: Separated files by functionalities 
- **Trade-off**: Project look huge, but just 3 APIs included 

## Known Limitations or Assumptions

- IDK money data is saved as decimal is good or not

### Testing
- Don't have enough time to think about edge test cases

### Payment Processing
- Do not have enough time to do the payment transer in correct way, like setting webhook, testing payment apps..., bla bla
- Tracking status currently by getting data from database ( This is not correct way but we only have 4hours )

### Invoice Management
- Too skeleton 

### Security
- No authentication => take too much time 

