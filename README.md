# LTI ATS

**Applicant Tracking System** — Monorepo fullstack con React + Vite, Node.js + Express y PostgreSQL.

## Estructura

```
ATS-LTI-1.0/
├── backend/            # API REST — Node.js + Express
│   ├── src/
│   │   └── index.js
│   ├── .env
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── frontend/           # UI — React + Vite
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Servicios

| Servicio    | Puerto | Descripción              |
|-------------|--------|--------------------------|
| Frontend    | 5173   | React + Vite             |
| Backend     | 3001   | Node.js + Express        |
| PostgreSQL  | 5432   | Base de datos            |

## Endpoints del backend

| Método | Ruta      | Descripción                        |
|--------|-----------|------------------------------------|
| GET    | `/`       | Info básica del servicio           |
| GET    | `/health` | Estado del backend y la BD         |

## Levantar con Docker (recomendado)

```bash
docker-compose up --build
```

Esto levanta los tres servicios automáticamente:
- Frontend en [http://localhost:5173](http://localhost:5173)
- Backend en [http://localhost:3001](http://localhost:3001)
- Health check en [http://localhost:3001/health](http://localhost:3001/health)

## Desarrollo local (sin Docker)

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

> **Nota:** Para desarrollo local sin Docker, el backend apuntará a `localhost` para la BD. Ajusta el `DB_HOST` en `backend/.env` si usas Postgres local.

## Variables de entorno

El archivo `backend/.env` contiene la configuración por defecto:

```env
PORT=3001
DB_HOST=postgres        # nombre del servicio en docker-compose
DB_PORT=5432
DB_NAME=ltiats
DB_USER=postgres
DB_PASSWORD=postgres
```

## Requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (para el modo Docker)
- Node.js 20+ (para desarrollo local)
