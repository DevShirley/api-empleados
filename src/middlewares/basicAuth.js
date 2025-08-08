// src/middlewares/basicAuth.js
import basicAuth from "express-basic-auth";

export default basicAuth({
  users: { admin: "123456" }, // usuario: contraseña
  challenge: true, // pide credenciales si no se envían
  unauthorizedResponse: (req) => {
    return { message: "No autorizado" };
  }
});
