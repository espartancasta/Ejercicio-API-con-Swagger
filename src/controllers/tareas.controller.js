const pool = require('../config/db');

const ESTADOS_VALIDOS = ['pendiente', 'en_progreso', 'completada'];

function estadoEsValido(estado) {
  return ESTADOS_VALIDOS.includes(estado);
}

function limpiarFecha(fechaLimite) {
  if (fechaLimite === undefined || fechaLimite === '') return null;
  return fechaLimite;
}

async function obtenerTareaPorId(id) {
  const [rows] = await pool.query('SELECT * FROM tareas WHERE id = ?', [id]);
  return rows[0] || null;
}

async function listarTareas(req, res, next) {
  try {
    const { estado } = req.query;

    if (estado && !estadoEsValido(estado)) {
      return res.status(400).json({ error: 'Estado invalido. Usa pendiente, en_progreso o completada.' });
    }

    const [rows] = estado
      ? await pool.query('SELECT * FROM tareas WHERE estado = ? ORDER BY id DESC', [estado])
      : await pool.query('SELECT * FROM tareas ORDER BY id DESC');

    return res.status(200).json(rows);
  } catch (error) {
    return next(error);
  }
}

async function obtenerTarea(req, res, next) {
  try {
    const tarea = await obtenerTareaPorId(req.params.id);

    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    return res.status(200).json(tarea);
  } catch (error) {
    return next(error);
  }
}

async function crearTarea(req, res, next) {
  try {
    const {
      titulo,
      descripcion = null,
      estado = 'pendiente',
      fecha_limite: fechaLimite = null,
    } = req.body;

    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ error: 'El campo titulo es obligatorio.' });
    }

    if (!estadoEsValido(estado)) {
      return res.status(400).json({ error: 'Estado invalido. Usa pendiente, en_progreso o completada.' });
    }

    const [result] = await pool.query(
      `INSERT INTO tareas (titulo, descripcion, estado, fecha_limite)
       VALUES (?, ?, ?, ?)`,
      [titulo.trim(), descripcion, estado, limpiarFecha(fechaLimite)]
    );

    const tareaCreada = await obtenerTareaPorId(result.insertId);
    return res.status(201).json(tareaCreada);
  } catch (error) {
    return next(error);
  }
}

async function reemplazarTarea(req, res, next) {
  try {
    const { titulo, descripcion, estado, fecha_limite: fechaLimite } = req.body;

    if (!titulo || !titulo.trim()) {
      return res.status(400).json({ error: 'El campo titulo es obligatorio para PUT.' });
    }

    if (descripcion === undefined || estado === undefined || fechaLimite === undefined) {
      return res.status(400).json({
        error: 'PUT reemplaza la tarea completa. Envia titulo, descripcion, estado y fecha_limite.',
      });
    }

    if (!estadoEsValido(estado)) {
      return res.status(400).json({ error: 'Estado invalido. Usa pendiente, en_progreso o completada.' });
    }

    const [result] = await pool.query(
      `UPDATE tareas
       SET titulo = ?, descripcion = ?, estado = ?, fecha_limite = ?
       WHERE id = ?`,
      [titulo.trim(), descripcion, estado, limpiarFecha(fechaLimite), req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const tareaActualizada = await obtenerTareaPorId(req.params.id);
    return res.status(200).json(tareaActualizada);
  } catch (error) {
    return next(error);
  }
}

async function actualizarEstado(req, res, next) {
  try {
    const campos = Object.keys(req.body || {});
    const { estado } = req.body;

    if (campos.length !== 1 || !campos.includes('estado')) {
      return res.status(400).json({ error: 'PATCH debe recibir unicamente el campo estado.' });
    }

    if (!estadoEsValido(estado)) {
      return res.status(400).json({ error: 'Estado invalido. Usa pendiente, en_progreso o completada.' });
    }

    const [result] = await pool.query('UPDATE tareas SET estado = ? WHERE id = ?', [estado, req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const tareaActualizada = await obtenerTareaPorId(req.params.id);
    return res.status(200).json(tareaActualizada);
  } catch (error) {
    return next(error);
  }
}

async function eliminarTarea(req, res, next) {
  try {
    const [result] = await pool.query('DELETE FROM tareas WHERE id = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  listarTareas,
  obtenerTarea,
  crearTarea,
  reemplazarTarea,
  actualizarEstado,
  eliminarTarea,
};
