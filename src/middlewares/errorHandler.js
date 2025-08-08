// src/middlewares/errorHandler.js
export default (err, req, res, next) => {
  console.error(err); // para ver en consola
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV !== "production" ? { stack: err.stack } : {})
  });
};
