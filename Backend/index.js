// --- Dependencias ---
const express = require("express");
const cors = require("cors");
const path = require("path");   // 👈 Importamos path
const app = express();
const PORT = 3000;


app.use(cors());            
app.use(express.json());  

// --- Servir imágenes desde la carpeta Front/imagenes ---
app.use("/imagenes", express.static(path.join(__dirname, "../Front/imagenes")));

// --- Catálogo de productos ---
const products = [
  { id: 1, name: "Hoodie 1", price: 80000, image: "http://localhost:3000/imagenes/imagen-1.jpg" },
  { id: 2, name: "Hoodie 2", price: 80000, image: "http://localhost:3000/imagenes/imagen-2.jpg" },
  { id: 3, name: "Hoodie 3", price: 80000, image: "http://localhost:3000/imagenes/imagen-3.jpg" }
];

// --- Endpoint de productos ---
app.get("/api/products", (req, res) => {
  res.json(products);
});

// --- Iniciar servidor ---
app.listen(PORT, () => {
  console.log(`🚀 Backend corriendo en http://localhost:${PORT}`);
});
