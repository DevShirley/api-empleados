// src/app.js
import express from "express";
import morgan from "morgan";
import employeesRoutes from "./routes/employees.routes.js";
import basicAuthMiddleware from "./middlewares/basicAuth.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

// Middleware para registrar solicitudes
app.use(morgan("dev"));

// Middleware para procesar JSON
app.use(express.json());

// Rutas con autenticación básica
app.use("/api", basicAuthMiddleware, employeesRoutes);

// Middleware para manejo de errores
app.use(errorHandler);

export default app;
