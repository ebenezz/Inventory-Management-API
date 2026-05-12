# 📦 Inventory & Transaction Management Service

A robust NestJS backend for managing products and stock transactions with high data integrity.

## 🚀 Quick Start (Full Docker)

The easiest way to run the project is using Docker. This will start the API, the Database, and the Swagger UI automatically.

1. **Clone the repo**
2. **Start everything:**
   ```bash
   docker-compose up --build
   ```
3. **Initialize the Database:**
   In a new terminal, run the migrations inside the container:
   ```bash
   docker exec -it nest-api npx typeorm-ts-node-commonjs migration:run -d src/data-source.ts
   ```
4. **Access the API:**
   - **Swagger UI**: [http://localhost:3000/api](http://localhost:3000/api)
   - **API Base**: `http://localhost:3000`

---

## 🧪 Testing Flow

Use the **Swagger UI** (`/api`) to test these steps:

1. **Create Users**: Create two users via `POST /users`.
2. **Create Product**: Use a User's UUID to create a product (provide a unique `sku`).
3. **Get Status**: Search for the product using either its **UUID** or its **SKU** via `GET /products/status/{identifier}`.
4. **Adjust Stock**: 
   - Provide the product `identifier` (ID or SKU) and a `userId`.
   - **Ownership Rule**: If the `userId` doesn't match the creator, you'll get a `403 Forbidden`.
5. **Audit Trail**: View the history of all changes via `GET /transactions`.

---

## 📖 API Reference

| Endpoint | Method | Params | Description |
| :--- | :--- | :--- | :--- |
| `/users` | `POST` | Body | Create a new system user. |
| `/products` | `POST` | Body | Create product (needs creator ID). |
| `/products/status/:id` | `GET` | ID or SKU | Get current stock & details. |
| `/products/adjust` | `PUT` | Body | Adjust stock (+/-). Validates creator. |
| `/transactions` | `GET` | - | Full audit log of all changes. |

---

## 🛡️ Key Technical Features

- **Concurrency Control**: Implements **Pessimistic Writing Locks** to prevent race conditions during high-volume stock adjustments.
- **Data Atomicity**: Uses **Database Transactions** to ensure that stock updates and transaction logs are created as a single atomic unit.
- **Ownership Verification**: Enforces a rule where only the original creator of a product can perform stock adjustments.
- **Flexible Lookups**: Intelligent identifier detection allows users to interact with products using either technical UUIDs or human-readable SKUs.
- **Validation**: Strict schema enforcement using `class-validator` and DTOs.

## 🚀 Created By Abenezer Tewodros 🚀

Email: [abenezerted3@gmail.com]