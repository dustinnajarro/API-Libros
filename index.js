const express = require("express");
const cors = require("cors");
const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos de ejemplo
let libros = [
  { id: 1, nombre: "Cien años de soledad", año: 1967 },
  { id: 2, nombre: "Don Quijote de la Mancha", año: 1605 },
  { id: 3, nombre: "El Principito", año: 1943 },
  { id: 4, nombre: "La Odisea", año: -700 }
];

// Ruta de bienvenida
app.get("/", (req, res) => {
  res.json({ mensaje: "Bienvenido a la API de Libros 📚" });
});

// Listar todos los libros
app.get("/api/libros", (req, res) => {
  res.json(libros);
});

// Obtener por ID
app.get("/api/libros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const libro = libros.find(l => l.id === id);
  if (!libro) return res.status(404).json({ error: "Libro no encontrado" });
  res.json(libro);
});

// Buscar por nombre
app.get("/api/libros/nombre/:nombre", (req, res) => {
  const nombre = req.params.nombre.toLowerCase();
  const resultados = libros.filter(l => l.nombre.toLowerCase().includes(nombre));
  if (resultados.length === 0) return res.status(404).json({ error: "No se encontraron libros" });
  res.json(resultados);
});

// Buscar por año (parámetro de consulta)
app.get("/api/buscar", (req, res) => {
  const año = parseInt(req.query.año);
  if (!año) return res.status(400).json({ error: "Debe proporcionar ?año=" });
  const resultados = libros.filter(l => l.año === año);
  if (resultados.length === 0) return res.status(404).json({ error: "No se encontraron libros" });
  res.json(resultados);
});

// Agregar un nuevo libro
app.post("/api/libros", (req, res) => {
  const nuevoLibro = {
    id: libros.length + 1,
    nombre: req.body.nombre,
    año: req.body.año
  };
  libros.push(nuevoLibro);
  res.status(201).json(nuevoLibro);
});

// Actualizar un libro existente
app.put("/api/libros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = libros.findIndex(l => l.id === id);
  if (index === -1) return res.status(404).json({ error: "Libro no encontrado" });
  libros[index] = { id, ...req.body };
  res.json(libros[index]);
});

// Eliminar un libro
app.delete("/api/libros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const existe = libros.some(l => l.id === id);
  if (!existe) return res.status(404).json({ error: "Libro no encontrado" });
  libros = libros.filter(l => l.id !== id);
  res.json({ mensaje: "Libro eliminado correctamente" });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
