-- Datos iniciales (ejecutar una sola vez, después de schema.sql)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Usuario administrador: contraseña admin1234 cifrada con bcrypt
INSERT INTO usuarios (nombre, email, password, rol)
VALUES (
  'Administrador',
  'admin@fichasprimaria.com',
  crypt('admin1234', gen_salt('bf', 10)),
  'admin'
);

-- Una ficha de ejemplo por asignatura
INSERT INTO fichas (titulo, descripcion, materia_id, nivel, contenido, autor_id, estado)
VALUES
  (
    'Lectura: El gato de la vecina',
    'Lectura corta con una pregunta.',
    (SELECT id FROM materias WHERE nombre = 'Lengua'),
    1,
    '<h2>El gato de la vecina</h2><p>El gato duerme en el tejado.</p><p><strong>¿Dónde duerme el gato?</strong></p>',
    (SELECT id FROM usuarios WHERE email = 'admin@fichasprimaria.com'),
    'publicada'
  ),
  (
    'Sumas y restas hasta 20',
    'Operaciones básicas.',
    (SELECT id FROM materias WHERE nombre = 'Matemáticas'),
    1,
    '<h2>Sumas y restas</h2><ul><li>5 + 7 = ...</li><li>18 - 6 = ...</li></ul>',
    (SELECT id FROM usuarios WHERE email = 'admin@fichasprimaria.com'),
    'publicada'
  ),
  (
    'Colours',
    'Colores básicos en inglés.',
    (SELECT id FROM materias WHERE nombre = 'Inglés'),
    1,
    '<h2>Colours</h2><ul><li>Rojo: ...</li><li>Azul: ...</li><li>Verde: ...</li></ul>',
    (SELECT id FROM usuarios WHERE email = 'admin@fichasprimaria.com'),
    'publicada'
  ),
  (
    'Animales vertebrados',
    'Los grupos de vertebrados.',
    (SELECT id FROM materias WHERE nombre = 'Conocimiento del medio'),
    1,
    '<h2>Animales vertebrados</h2><ul><li>Mamíferos</li><li>Aves</li><li>Peces</li><li>Reptiles</li><li>Anfibios</li></ul>',
    (SELECT id FROM usuarios WHERE email = 'admin@fichasprimaria.com'),
    'publicada'
  );
