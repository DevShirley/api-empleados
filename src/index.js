import express from "express";
import employeesRoutes from "./routes/employees.routes.js";

const app = express();

app.use(express.json());

// Rutas de empleados
app.use("/api/employees", employeesRoutes);

// Ruta raíz para probar
app.get("/", (req, res) => {
  res.send("Bienvenido a la API de empleados 🚀");
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
