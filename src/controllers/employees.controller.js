// src/controllers/employees.controller.js

// Obtener todos los empleados
export const getEmployees = (req, res) => {
  res.send("Lista de empleados");
};

// Obtener un empleado por ID
export const getEmployee = (req, res) => {
  res.send(`Empleado con ID ${req.params.id}`);
};

// Crear un nuevo empleado
export const createEmployee = (req, res) => {
  res.send("Empleado creado");
};

// Actualizar un empleado
export const updateEmployee = (req, res) => {
  res.send(`Empleado con ID ${req.params.id} actualizado`);
};

// Eliminar un empleado
export const deleteEmployee = (req, res) => {
  res.send(`Empleado con ID ${req.params.id} eliminado`);
};
