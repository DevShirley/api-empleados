// src/swagger.js
import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Empleados",
      version: "1.0.0",
      description: "API para gestionar empleados - Shirley Arango Cardona",
    },
  },
  apis: ["./src/routes/*.js", "./src/controllers/*.js"], // si dejas comentarios JSDoc en rutas/controllers
};

export const specs = swaggerJsdoc(options);
