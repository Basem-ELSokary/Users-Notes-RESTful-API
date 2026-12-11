import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { AppDataSource } from "./config/data-source";
import userRoutes from "./routes/user.routes";
import noteRoutes from "./routes/note.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();
app.use(cors());
app.use(express.json());

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Users & Notes RESTful API",
    version: "1.0.0",
    description: "API متكامل لإدارة المستخدمين والملاحظات باستخدام Node.js و TypeORM و PostgreSQL",
  },
  paths: {
    "/api/users": {
      get: {
        tags: ["Users"],
        summary: "جلب جميع المستخدمين مع ملاحظاتهم",
        responses: { 200: { description: "نجاح" } },
      },
      post: {
        tags: ["Users"],
        summary: "إنشاء مستخدم جديد",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  name: { type: "string", example: "Basem ElSokary" },
                  email: { type: "string", example: "basem@example.com" },
                },
              },
            },
          },
        },
        responses: { 201: { description: "تم الإنشاء" } },
      },
    },
    "/api/notes": {
      get: {
        tags: ["Notes"],
        summary: "جلب جميع الملاحظات",
        responses: { 200: { description: "نجاح" } },
      },
      post: {
        tags: ["Notes"],
        summary: "إضافة ملاحظة جديدة",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  title: { type: "string", example: "ملاحظة هامة" },
                  content: { type: "string", example: "محتوى الملاحظة التجريبية" },
                  userId: { type: "string", example: "uuid-here" },
                },
              },
            },
          },
        },
        responses: { 201: { description: "تم الإنشاء" } },
      },
    },
    "/api/notes/{id}": {
      put: {
        tags: ["Notes"],
        summary: "تحديث ملاحظة محددة",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "تم التحديث" } },
      },
      delete: {
        tags: ["Notes"],
        summary: "حذف ملاحظة محددة",
        parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
        responses: { 200: { description: "تم الحذف" } },
      },
    },
  },
};

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api/users", userRoutes);
app.use("/api/notes", noteRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

AppDataSource.initialize()
  .then(() => {
    console.log("Connected to PostgreSQL successfully!");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Swagger Docs available at http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((error) => console.error("Database connection failed:", error));
