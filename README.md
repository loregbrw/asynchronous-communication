# Asynchronous Communication Example (Product & Log Services)

This project demonstrates asynchronous communication between two microservices using RabbitMQ (CloudAMQP) and Node.js (TypeScript).

- `product-service` → Publishes messages (e.g. when a product is created).
- `log-service` → Consumes those messages and logs them.

## Stack

- `Node.js` + `TypeScript`
- `Express.js`
- `RabbitMQ` (via CloudAMQP)
- `amqplib` for message broker communication
- `ts-node-dev` for hot-reload development


## Setup

### 1. Clone the repository

```bash
git clone https://github.com/loregbrw/asynchronous-communication.git
cd asynchronous-communication
```

### 2. Install dependencies

In each service folder, run:

```bash
npm i
```

### 3. Configure environment variable

Both services use the same RabbitMQ connection.
Before starting, set the `CloudAMQP` connection URL:

On PowerShell (Windows):

```bash
$env:CLOUDAMQP_URL="amqps://ncojwtvj:bYTRqY9xwR2lKYaaHceQqU1d1Kr5Sw7n@jackal.rmq.cloudamqp.com/ncojwtvj"
```

### 4. Start the services

In product-service:

```bash
npm run dev
```

In log-service:

```bash
npm run dev
```

### 5. Test the communication

Create a new product using curl:

```bash
curl -X POST http://localhost:3000/products \
    -H "Content-Type: application/json" \
    -d "{\"name\": \"Example product\"}"
```

#### Expected result:

- The `product-service` returns a success response.
- The `log-service` logs a received event like:

```bash
[x] Received event: product.created data: { id: "...", name: "Example product", createdAt: "..." }
```