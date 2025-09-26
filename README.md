# Geo Processor Gateway (NestJS)

Gateway **NestJS** que actúa como Backend-for-Frontend (BFF) delante del servicio Python (FastAPI).
Valida la solicitud, reenvía al microservicio Python y opcionalmente cachea respuestas.

---

## Características

- **Endpoints simples**:
  - `GET /api/health` → reenvía al `GET /api/health` del servicio Python.
  - `POST /api/process` → valida cuerpo y reenvía a `POST /api/process` del servicio Python.
- **Validación** con `class-validator`/`class-transformer` en los DTOs.
- **Configuración** por variables de entorno (`.env`).

---

## Estructura del proyecto

```
geo-processor-nest/
├── src/
│   ├── main.ts                      # bootstrap Nest
│   ├── app.module.ts                # módulo raíz: Config, Cache, Http y Geo feature
│   ├── common/
│   │   ├── config.service.ts        # wrapper sobre @nestjs/config
│   │   ├── cache.config.ts          # configuración CacheModule (in-memory / Redis)
│   │   └── http-exception.filter.ts # mapea errores hacia respuestas limpias
│   └── geo/
│       ├── geo.controller.ts        # rutas /health y /process
│       ├── geo.service.ts           # llamadas HTTP al servicio Python
│       └── dto/
│           └── process.dto.ts       # validación del body { points: [{lat,lng}, ...] }
├── .env.example
├── package.json
├── tsconfig.json
├── tsconfig.build.json
└── nest-cli.json
```

---

## Requisitos

- **Node.js 20+**
- **npm** o **yarn**

> Asegúrate de tener el microservicio **Python (FastAPI)** corriendo, por defecto en `http://localhost:8000`.

---

## Variables de entorno

Crea tu `.env` a partir de `.env.rename`:

```bash
cp .env.rename .env
```

Valores disponibles:

```env
# URL del microservicio Python (FastAPI)
PY_SERVICE_URL=http://localhost:8000/api

# API key que el gateway inyecta en el header x-api-key al llamar al Python
PY_SERVICE_API_KEY=nLBmh4RfVEuEzhUwcXTMipzEWt7595NH

# TTL del caché en segundos (aplica a in-memory o Redis)
CACHE_TTL=60

```

---

## Instalación y ejecución (sin Docker)

### 1) Instalar dependencias
```bash
npm install
```

### 2) Compilar (opcional para prod)
```bash
npm run build
```

### 3) Ejecutar en desarrollo (hot reload)
```bash
npm run start:dev
```

### 4) Ejecutar en producción (compilado a dist/)
```bash
npm run start:prod
```

El servidor quedará escuchando en **http://localhost:3000**.

---

## Endpoints y ejemplos con curl

> Asegúrate de que tu servicio **Python** esté activo en `PY_SERVICE_URL` y que acepte la **MISMA** API key configurada en `PY_SERVICE_API_KEY`.

### 1) `GET /health` (proxy al servicio Python)
```bash
curl -s http://localhost:3000/api/health
# → { "success": True }
```

### 2) `POST /process` (valida y reenvía al Python con x-api-key)
```bash
curl -s -X POST http://localhost:3000/api/process   -H "Content-Type: application/json"   -d '{"points":[{"lat":40.7128,"lng":-74.0060},{"lat":34.0522,"lng":-118.2437},{"lat":41.8781,"lng":-87.6298}]}'

# Respuesta esperada (ejemplo):
# {
#   "centroid": { "lat": 38.21436666666667, "lng": -93.2929 },
#   "bounds": { "north": 41.8781, "south": 34.0522, "east": -74.006, "west": -118.2437 }
# }
```

---

## Notas de configuración

- **Caché**: por defecto es in-memory con TTL controlado por `CACHE_TTL`:
- **Timeout HTTP** hacia el Python: se define en `HttpModule.register({ timeout: 5000 })` dentro de `app.module.ts`.
- **Errores**: el filtro `AllExceptionsFilter` traduce errores HTTP del servicio Python para que el cliente vea códigos coherentes (p. ej., 401/400).

---

## Scripts disponibles

```json
{
  "scripts": {
    "start": "nest start",
    "start:dev": "nest start --watch",
    "start:prod": "node dist/main.js",
    "build": "nest build",
  }
}
```
