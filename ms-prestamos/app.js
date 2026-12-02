const express = require('express');

const app = express();
const PORT = 3001;
const URL_CATALOGO = 'http://localhost:3000/api/libros';

// Permite recibir datos en formato JSON
app.use(express.json());

// Solicitar un préstamo
app.post('/api/prestamos', async (req, res) => {
  const { id_libro, nombre_usuario } = req.body ?? {};

  if (!Number.isInteger(id_libro) || !nombre_usuario) {
    return res.status(400).json({
      error: 'Debe enviar id_libro (número entero) y nombre_usuario'
    });
  }

  try {
    // Comunicación sincrónica con el microservicio de catálogo
    const respuesta = await fetch(`${URL_CATALOGO}/${id_libro}`);

    if (respuesta.status === 404) {
      return res.status(400).json({
        error: 'Préstamo rechazado: el libro no está disponible (no existe o no tiene stock)'
      });
    }

    if (!respuesta.ok) {
      throw new Error(`El catálogo respondió con estado ${respuesta.status}`);
    }

    const libro = await respuesta.json();

    res.status(201).json({
      mensaje: 'Préstamo aprobado',
      prestamo: {
        id_libro: libro.id,
        titulo: libro.titulo,
        nombre_usuario
      }
    });
  } catch (error) {
    // Se ejecuta si el catálogo está apagado, caído o responde mal
    console.error('Error al comunicarse con ms-catalogo:', error.message);
    res.status(500).json({
      error: 'El servicio de catálogo no responde. Intente más tarde'
    });
  }
});

app.listen(PORT, () => {
  console.log(`ms-prestamos corriendo en http://localhost:${PORT}`);
});
