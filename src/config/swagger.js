const swaggerJsdoc = require('swagger-jsdoc');

const port = process.env.PORT || 4010;

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Tareas',
      version: '1.0.0',
      description: 'CRUD de tareas documentado con Swagger/OpenAPI.',
    },
    servers: [
      {
        url: `http://localhost:${port}`,
        description: 'Servidor local',
      },
    ],
    tags: [
      {
        name: 'Tareas',
        description: 'Operaciones CRUD para administrar tareas',
      },
    ],
    components: {
      schemas: {
        Tarea: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            titulo: { type: 'string', example: 'Documentar API con Swagger' },
            descripcion: {
              type: 'string',
              nullable: true,
              example: 'Agregar documentacion OpenAPI a cada endpoint.',
            },
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              example: 'pendiente',
            },
            fecha_limite: {
              type: 'string',
              format: 'date',
              nullable: true,
              example: '2026-07-15',
            },
            creado_en: {
              type: 'string',
              format: 'date-time',
              example: '2026-07-09 10:00:00',
            },
          },
        },
        TareaCreate: {
          type: 'object',
          required: ['titulo'],
          properties: {
            titulo: { type: 'string', example: 'Nueva tarea desde Swagger' },
            descripcion: { type: 'string', nullable: true, example: 'Tarea creada usando Try it out.' },
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              default: 'pendiente',
              example: 'pendiente',
            },
            fecha_limite: { type: 'string', format: 'date', nullable: true, example: '2026-07-20' },
          },
        },
        TareaPut: {
          type: 'object',
          required: ['titulo', 'descripcion', 'estado', 'fecha_limite'],
          properties: {
            titulo: { type: 'string', example: 'Tarea reemplazada con PUT' },
            descripcion: { type: 'string', nullable: true, example: 'Todos los campos fueron enviados y reemplazados.' },
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              example: 'en_progreso',
            },
            fecha_limite: { type: 'string', format: 'date', nullable: true, example: '2026-07-25' },
          },
        },
        EstadoPatch: {
          type: 'object',
          required: ['estado'],
          additionalProperties: false,
          properties: {
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              example: 'completada',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string', example: 'Tarea no encontrada' },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJsdoc(options);
