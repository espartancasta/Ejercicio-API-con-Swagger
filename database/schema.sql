CREATE DATABASE IF NOT EXISTS tareas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tareas_db;

DROP TABLE IF EXISTS tareas;

CREATE TABLE tareas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  descripcion TEXT,
  estado ENUM('pendiente','en_progreso','completada') DEFAULT 'pendiente',
  fecha_limite DATE,
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tareas (titulo, descripcion, estado, fecha_limite) VALUES
('Disenar base de datos', 'Crear la tabla tareas con sus campos principales.', 'completada', '2026-07-10'),
('Configurar Express', 'Levantar el servidor backend en el puerto 4000.', 'completada', '2026-07-11'),
('Crear endpoint GET', 'Listar todas las tareas desde MySQL.', 'en_progreso', '2026-07-12'),
('Documentar con Swagger', 'Agregar anotaciones OpenAPI en las rutas.', 'pendiente', '2026-07-13'),
('Probar Try it out', 'Ejecutar GET, POST, PUT, PATCH y DELETE desde Swagger UI.', 'pendiente', '2026-07-14');
