const express = require('express');

const app = express();
const PORT = 3000;

// Base de datos simulada
const libros = [
  { id: 1, titulo: 'Cien años de soledad', stock: 4 },
  { id: 2, titulo: 'Rayuela', stock: 2 },
  { id: 3, titulo: 'El Aleph', stock: 5 },
  { id: 4, titulo: 'Ficciones', stock: 0 } // Sin stock, para probar el caso de error
];

// Obtener un libro por su ID
app.get('/api/libros/:id', (req, res) => {
  const id = Number(req.params.id);
  const libro = libros.find((l) => l.id === id);

  if (!libro || libro.stock <= 0) {
    return res.status(404).json({ error: 'El libro no existe o no tiene stock' });
  }

  res.status(200).json(libro);
});

app.listen(PORT, () => {
  console.log(`ms-catalogo corriendo en http://localhost:${PORT}`);
});
