# API REST – Sistema de Control de Rescate de Animales

Backend del sistema de rescate de animales, hecho con **Node.js, Express y MongoDB (Mongoose)**.

## Tecnologías
- Node.js 18+ y Express 4
- MongoDB Atlas con Mongoose 8
- Helmet (cabeceras de seguridad), CORS, Morgan (logs), dotenv

## Estructura
```
src/
├── config/db.js                  # Conexión a MongoDB
├── models/Rescate.js             # Esquema y validaciones
├── controllers/rescateController.js  # Lógica CRUD
├── routes/rescateRoutes.js       # Endpoints
├── middlewares/errorHandler.js   # Manejo de errores
├── app.js                        # Configuración de Express
└── server.js                     # Arranque del servidor
```

## Instalación
```bash
npm install
cp .env.example .env    # y coloca tu cadena de MongoDB Atlas
npm run dev
```

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/health | Estado del servidor |
| GET | /api/rescates | Lista todos los rescates (filtros: `estado`, `especie`, `ciudad`) |
| GET | /api/rescates/:id | Obtiene un rescate |
| POST | /api/rescates | Registra un rescate |
| PUT | /api/rescates/:id | Actualiza un rescate |
| DELETE | /api/rescates/:id | Elimina un rescate |

## Pruebas
Importa `postman_collection.json` en Postman y ejecuta las peticiones en orden (el POST guarda el `id` automáticamente).
