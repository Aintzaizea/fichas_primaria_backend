-- =====================================================================
-- Fichas Primaria · esquema de la base de datos (PostgreSQL)
-- Ejecútalo una vez sobre una base de datos vacía.
-- =====================================================================

-- Solo para desarrollo: borra todo y empieza de cero.
-- NO lo ejecutes en la base de datos de la web desplegada.
-- DROP TABLE IF EXISTS favoritos, asignaciones, fichas, materias, usuarios CASCADE;

-- ---------------------------------------------------------------------
-- usuarios: padres/madres, profesores, editores (jefes de estudios) y admin
-- El visitante no tiene cuenta, así que no aparece aquí.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS usuarios (
  id          SERIAL PRIMARY KEY,
  nombre      VARCHAR(100) NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,
  password    VARCHAR(255) NOT NULL,                 -- contraseña cifrada (hash)
  rol         VARCHAR(20)  NOT NULL DEFAULT 'padre'
              CHECK (rol IN ('padre', 'profesor', 'editor', 'admin')),
  activo      BOOLEAN      NOT NULL DEFAULT TRUE,    -- FALSE = cuenta bloqueada
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ---------------------------------------------------------------------
-- materias: las asignaturas, cada una con su color
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS materias (
  id      SERIAL PRIMARY KEY,
  nombre  VARCHAR(50) NOT NULL UNIQUE,
  color   VARCHAR(7)  NOT NULL
          CHECK (color ~ '^#[0-9A-Fa-f]{6}$')        -- código hexadecimal, p. ej. #E53935
);

-- ---------------------------------------------------------------------
-- fichas: el contenido se guarda como HTML (salida del editor de texto)
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS fichas (
  id             SERIAL PRIMARY KEY,
  titulo         VARCHAR(150) NOT NULL,
  descripcion    VARCHAR(300),
  materia_id     INTEGER  NOT NULL REFERENCES materias(id) ON DELETE RESTRICT,
  nivel          SMALLINT NOT NULL CHECK (nivel BETWEEN 1 AND 3),
  contenido      TEXT     NOT NULL,
  autor_id       INTEGER  REFERENCES usuarios(id) ON DELETE SET NULL,
  estado         VARCHAR(20) NOT NULL DEFAULT 'pendiente'
                 CHECK (estado IN ('pendiente', 'publicada', 'rechazada')),
  motivo_rechazo TEXT,
  revisada_por   INTEGER  REFERENCES usuarios(id) ON DELETE SET NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- Si una ficha está rechazada, el motivo es obligatorio.
  CHECK (estado <> 'rechazada' OR (motivo_rechazo IS NOT NULL AND motivo_rechazo <> ''))
);

-- Acelera el catálogo (filtra por estado, materia y nivel).
CREATE INDEX IF NOT EXISTS idx_fichas_catalogo ON fichas (estado, materia_id, nivel);

-- ---------------------------------------------------------------------
-- asignaciones: qué asignatura y nivel tiene asignado cada profesor
-- Un profesor puede tener varias filas (varias asignaturas y niveles).
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS asignaciones (
  id           SERIAL PRIMARY KEY,
  profesor_id  INTEGER  NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  materia_id   INTEGER  NOT NULL REFERENCES materias(id) ON DELETE CASCADE,
  nivel        SMALLINT NOT NULL CHECK (nivel BETWEEN 1 AND 3),
  UNIQUE (profesor_id, materia_id, nivel)
);

-- ---------------------------------------------------------------------
-- favoritos: fichas que guarda cada usuario
-- La clave primaria doble impide guardar dos veces la misma ficha.
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS favoritos (
  usuario_id  INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  ficha_id    INTEGER NOT NULL REFERENCES fichas(id)   ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (usuario_id, ficha_id)
);

-- ---------------------------------------------------------------------
-- Datos iniciales: las cuatro asignaturas con su color
-- ---------------------------------------------------------------------
INSERT INTO materias (nombre, color) VALUES
  ('Lengua',               '#E53935'),  -- rojo
  ('Matemáticas',          '#1E88E5'),  -- azul
  ('Inglés',               '#FDD835'),  -- amarillo
  ('Conocimiento del medio', '#43A047') -- verde
ON CONFLICT (nombre) DO NOTHING;
