# API REST de Tareas documentada con Swagger

Proyecto backend con Node.js, Express, MySQL y Swagger/OpenAPI.

La API permite gestionar tareas con operaciones REST: `GET`, `POST`, `PUT`, `PATCH` y `DELETE`.
Tambien incluye documentacion interactiva con Swagger UI para probar cada endpoint usando `Try it out`.

## Estructura del proyecto

```txt
api-tareas-swagger/
|-- src/
|   |-- config/
|   |   |-- db.js
|   |   `-- swagger.js
|   |-- controllers/
|   |   `-- tareas.controller.js
|   |-- routes/
|   |   `-- tareas.routes.js
|   `-- app.js
|-- database/
|   `-- schema.sql
|-- docs/
|-- server.js
|-- docker-compose.yml
|-- .env.example
`-- package.json
```

## Requisitos

- Node.js 18 o superior
- Docker Desktop
- Navegador web

## 1. Levantar MySQL con Docker

Desde la carpeta raiz del proyecto:

```bash
docker compose up -d
```

Esto levanta MySQL en el puerto local `3307` y carga automaticamente `database/schema.sql`.

Base de datos:

```txt
tareas_db
```

Tabla:

```txt
tareas
```

Campos:

```txt
id, titulo, descripcion, estado, fecha_limite, creado_en
```

Estados permitidos:

```txt
pendiente, en_progreso, completada
```

## 2. Instalar dependencias

```bash
npm install
```

## 3. Crear archivo .env

En Windows PowerShell:

```powershell
copy .env.example .env
```

En Linux/Mac/Git Bash:

```bash
cp .env.example .env
```

Contenido esperado:

```env
PORT=4010
DB_HOST=127.0.0.1
DB_PORT=3307
DB_USER=tareas_user
DB_PASSWORD=tareas_pass
DB_NAME=tareas_db
```

## 4. Levantar el servidor

```bash
npm run dev
```

El servidor queda disponible en:

```txt
http://localhost:4010
```

## 5. Health check

```txt
GET http://localhost:4010/api/health
```

Respuesta esperada:

```json
{
  "ok": true,
  "message": "API de tareas funcionando correctamente"
}
```

## 6. Swagger UI

Abrir:

```txt
http://localhost:4010/api-docs
```

Swagger UI muestra los 6 endpoints documentados bajo el tag `Tareas`.

## Endpoints requeridos

| Metodo | Ruta | Descripcion | Codigo esperado |
|---|---|---|---|
| GET | `/api/tareas` | Lista todas las tareas | 200 |
| GET | `/api/tareas/:id` | Consulta una tarea por id | 200 / 404 |
| POST | `/api/tareas` | Crea una nueva tarea | 201 / 400 |
| PUT | `/api/tareas/:id` | Reemplaza una tarea completa | 200 / 400 / 404 |
| PATCH | `/api/tareas/:id/estado` | Actualiza solo el estado | 200 / 400 / 404 |
| DELETE | `/api/tareas/:id` | Elimina una tarea | 204 / 404 |

## Prueba sugerida desde Swagger UI

1. Ejecutar `GET /api/tareas`.
2. Ejecutar `POST /api/tareas` con el ejemplo precargado.
3. Copiar el `id` generado.
4. Ejecutar `GET /api/tareas/{id}`.
5. Ejecutar `PUT /api/tareas/{id}`.
6. Ejecutar `PATCH /api/tareas/{id}/estado`.
7. Ejecutar `DELETE /api/tareas/{id}`.
8. Ejecutar otra vez `GET /api/tareas/{id}` para confirmar el `404`.
