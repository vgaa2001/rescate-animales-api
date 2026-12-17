# API REST – Sistema de Control de Rescate de Animales

Backend del sistema de rescate de animales, hecho con **Node.js, Express y MongoDB (Mongoose)**.

## Tecnologías
- Node.js 18+ y Express 4
- MongoDB Atlas con Mongoose 8
- Helmet (cabeceras de seguridad), CORS, Morgan (logs), dotenv
- Sanitización propia contra XSS e inyección NoSQL (`src/middlewares/sanitizar.js`)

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

## Modelo de datos (colección `rescates`)

| Campo | Valores |
|---|---|
| `titulo` | texto (obligatorio) |
| `descripcion` | texto |
| `categoria` | Perro, Gato, Silvestre (obligatorio) |
| `urgencia` | Alta, Media, Baja (obligatorio) |
| `estado` | Rescatado, En Tratamiento, En Adopción, Adoptado |
| complementarios | nombreAnimal, raza, sexo, edadAproximada, ubicacion{direccion, ciudad}, reportadoPor{nombre, telefono, email}, fechaRescate |

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/health | Estado del servidor |
| GET | /api/rescates | Lista todos los rescates (filtros: `estado`, `categoria`, `urgencia`, `ciudad`) |
| GET | /api/rescates/:id | Obtiene un rescate |
| POST | /api/rescates | Registra un rescate |
| PUT | /api/rescates/:id | Actualiza un rescate |
| DELETE | /api/rescates/:id | Elimina un rescate |

> Las rutas también responden sin el prefijo `/api` (ej. `GET /rescates`).

## Pruebas
Importa `postman_collection.json` en Postman y ejecuta las peticiones en orden (el POST guarda el `id` automáticamente).

## Despliegue en Render

1. En [render.com](https://render.com) → **New → Web Service** → conecta este repositorio (rama `main`).
2. **Build Command:** `npm install` · **Start Command:** `npm start` · **Instance:** Free.
3. **Environment Variables:**
   - `MONGODB_URI` = cadena de conexión de MongoDB Atlas (con `/rescate_animales`)
   - `CORS_ORIGIN` = URL del frontend en Vercel (ej. `https://rescate-animales.vercel.app`)
4. En MongoDB Atlas → **Network Access** → agregar `0.0.0.0/0` para permitir la conexión desde Render.

> El plan gratuito de Render "duerme" el servicio tras 15 minutos sin uso; la primera petición puede tardar ~50 segundos.
