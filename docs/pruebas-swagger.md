# Guía rápida para probar en Swagger UI

Abrir:

```txt
http://localhost:4000/api-docs
```

## POST /api/tareas

Body de prueba:

```json
{
  "titulo": "Preparar evidencia de Swagger",
  "descripcion": "Tomar captura de los endpoints probados con Try it out.",
  "estado": "pendiente",
  "fecha_limite": "2026-07-20"
}
```

Debe responder `201`.

## PUT /api/tareas/{id}

Body de prueba:

```json
{
  "titulo": "Tarea reemplazada desde Swagger",
  "descripcion": "Actualización total usando PUT.",
  "estado": "en_progreso",
  "fecha_limite": "2026-07-25"
}
```

Debe responder `200`.

## PATCH /api/tareas/{id}/estado

Body de prueba:

```json
{
  "estado": "completada"
}
```

Debe responder `200`.

## DELETE /api/tareas/{id}

Debe responder `204` sin contenido.
