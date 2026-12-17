const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: "1984", author: "George Orwell" },
  { id: 2, title: "El Principito", author: "Antoine de Saint-Exupéry" },
];

let nextId = 3;

// TODO: Consigna 4 - Middleware global

// TODO: Consigna 1 - GET /books

// TODO: Consigna 2 - GET /books/:id

// TODO: Consigna 3 - POST /books

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
