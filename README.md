# Products API (NestJS + MongoDB)

CRUD REST API for products, built with NestJS, Mongoose and DTO validation.

## Endpoints

| Method | Route | Action |
| --- | --- | --- |
| GET | `/product` | list all products |
| POST | `/product` | create a product |
| PUT | `/product/:id` | update a product |
| DELETE | `/product/:id` | delete a product |

Request bodies are validated with `class-validator` DTOs (`AddProductDto`, `UpdateProductDto`).

## Stack

NestJS 11, TypeScript, Mongoose, class-validator / class-transformer, Jest.

## Run

```bash
npm install
npm run start:dev     # http://localhost:3000
npm run test
```

The MongoDB connection string is set in `src/app.module.ts` (defaults to `mongodb://localhost:27017/nest`).
