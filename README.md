# TP4 - Arquitectura de Microservicios

Seminario Informático III - Mera Bruno

| Servicio | Puerto | Ruta |
|---|---|---|
| `ms-catalogo` | 3000 | `GET /api/libros/:id` |
| `ms-prestamos` | 3001 | `POST /api/prestamos` |

## Cómo ejecutar

Se necesita Node.js 18 o superior (por el `fetch` nativo). Abrir **dos terminales** en esta carpeta.

Terminal 1:

```bash
cd ms-catalogo
npm install
npm start
```

Terminal 2:

```bash
cd ms-prestamos
npm install
npm start
```

## Pruebas (Postman / Thunder Client)

`POST http://localhost:3001/api/prestamos`, con Body de tipo **raw / JSON**:

```json
{ "id_libro": 1, "nombre_usuario": "Bruno" }
```

| Caso | Estado esperado |
|---|---|
| `id_libro: 1`, ambos servidores encendidos | 201 - préstamo aprobado |
| `id_libro: 4` (sin stock) | 400 - libro no disponible |
| `id_libro: 99` (no existe) | 400 - libro no disponible |
| `ms-catalogo` apagado con `Ctrl + C` | 500 - el servicio de catálogo no responde |

## Reflexión sobre tolerancia a fallos

En el monolito, la consulta de un libro era una llamada interna. Al separar los servicios pasa a ser una petición de red, que puede fallar aunque `ms-prestamos` funcione bien. El bloque `try/catch` captura ese error: el servicio responde con un 500 y un mensaje claro, y sigue en ejecución para atender las siguientes peticiones. Cuando `ms-catalogo` vuelve a encenderse, los préstamos funcionan de nuevo sin reiniciar `ms-prestamos`.

La contrapartida de la comunicación sincrónica es que los préstamos dependen de que el catálogo esté disponible en el momento de la petición.
