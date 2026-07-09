const express = require('express');
const tareasController = require('../controllers/tareas.controller');

const router = express.Router();

/**
 * @swagger
 * /api/tareas:
 *   get:
 *     summary: Lista todas las tareas
 *     description: Devuelve todas las tareas registradas. Opcionalmente permite filtrar por estado.
 *     tags: [Tareas]
 *     parameters:
 *       - in: query
 *         name: estado
 *         required: false
 *         schema:
 *           type: string
 *           enum: [pendiente, en_progreso, completada]
 *         description: Estado usado para filtrar las tareas.
 *     responses:
 *       200:
 *         description: Arreglo de tareas obtenido correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Tarea'
 *       400:
 *         description: Estado invalido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/tareas', tareasController.listarTareas);

/**
 * @swagger
 * /api/tareas/{id}:
 *   get:
 *     summary: Consulta una tarea por id
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador de la tarea.
 *     responses:
 *       200:
 *         description: Tarea encontrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tarea'
 *       404:
 *         description: Tarea no encontrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/tareas/:id', tareasController.obtenerTarea);

/**
 * @swagger
 * /api/tareas:
 *   post:
 *     summary: Crea una nueva tarea
 *     tags: [Tareas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TareaCreate'
 *           example:
 *             titulo: "Preparar evidencia de Swagger"
 *             descripcion: "Tomar captura de los endpoints probados con Try it out."
 *             estado: "pendiente"
 *             fecha_limite: "2026-07-20"
 *     responses:
 *       201:
 *         description: Tarea creada correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tarea'
 *       400:
 *         description: Datos invalidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/tareas', tareasController.crearTarea);

/**
 * @swagger
 * /api/tareas/{id}:
 *   put:
 *     summary: Reemplaza una tarea completa
 *     description: PUT reemplaza el recurso completo, por eso deben enviarse todos los campos principales.
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador de la tarea.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TareaPut'
 *           example:
 *             titulo: "Tarea reemplazada desde Swagger"
 *             descripcion: "Actualizacion total usando PUT."
 *             estado: "en_progreso"
 *             fecha_limite: "2026-07-25"
 *     responses:
 *       200:
 *         description: Tarea reemplazada correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tarea'
 *       400:
 *         description: Datos invalidos o incompletos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Tarea no encontrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.put('/tareas/:id', tareasController.reemplazarTarea);

/**
 * @swagger
 * /api/tareas/{id}/estado:
 *   patch:
 *     summary: Actualiza solo el estado de una tarea
 *     description: PATCH modifica unicamente el campo estado, sin alterar titulo, descripcion o fecha_limite.
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador de la tarea.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EstadoPatch'
 *           example:
 *             estado: "completada"
 *     responses:
 *       200:
 *         description: Estado actualizado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tarea'
 *       400:
 *         description: Estado invalido o cuerpo incorrecto.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Tarea no encontrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.patch('/tareas/:id/estado', tareasController.actualizarEstado);

/**
 * @swagger
 * /api/tareas/{id}:
 *   delete:
 *     summary: Elimina una tarea
 *     tags: [Tareas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Identificador de la tarea.
 *     responses:
 *       204:
 *         description: Tarea eliminada correctamente. No devuelve contenido.
 *       404:
 *         description: Tarea no encontrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/tareas/:id', tareasController.eliminarTarea);

module.exports = router;
