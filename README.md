📋 Gestor de Clientes – Prueba Técnica Full Stack
📌 Descripción General
Este proyecto corresponde a la prueba técnica “Gestor de Clientes”, cuyo objetivo es construir una aplicación Full Stack que permita gestionar clientes mediante operaciones CRUD (Crear, Leer, Actualizar y Eliminar), cumpliendo buenas prácticas de desarrollo, validaciones estrictas y una interfaz usable.

La aplicación está compuesta por:

Backend: API REST con Node.js y Express

Frontend: Aplicación React con Hooks

Base de Datos: MySQL

Comunicación: JSON vía HTTP

🧱 Arquitectura del Proyecto
gestion-clientes/
│
├── backend/
│   ├── src/
│   │   ├── index.js
│   │   ├── routes/
│   │   │   └── clientes.routes.js
│   │   └── db/
│   │       └── index.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── db/
│   └── schema.sql
│
└── README.md
⚙️ Tecnologías Utilizadas
Backend
Node.js

Express

mysql2

dotenv

cors

Frontend
React

Hooks (useState, useEffect)

Fetch API

CSS puro

Base de Datos
MySQL 8

🗄️ Base de Datos
📄 Tabla clientes
CREATE TABLE clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  documento VARCHAR(20) NOT NULL UNIQUE,
  correo VARCHAR(100) NOT NULL,
  estado TINYINT DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
🔒 Decisiones de diseño
NOT NULL: garantiza integridad estructural

UNIQUE (documento): evita duplicados a nivel de base de datos

Validaciones críticas no se delegan solo al frontend

🔐 Variables de Entorno
Archivo .env:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=gestion_clientes
DB_PORT=3306


Archivo .env.example:
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
DB_PORT=
👉 Esto protege credenciales sensibles y facilita trabajo en equipo.

🚀 Backend – API REST
▶️ Instalación y ejecución
cd backend
npm install
node src/index.js
Servidor corre en:

http://localhost:3000
📌 Endpoints disponibles
Método	Endpoint	Descripción
GET	/api/clientes	Listar clientes
POST	/api/clientes	Crear cliente
PUT	/api/clientes/:id	Actualizar cliente
DELETE	/api/clientes/:id	Eliminar cliente
🛡️ Manejo de errores
Documento duplicado: detectado por código de error MySQL (ER_DUP_ENTRY)

Status Codes:

200 / 201: operación exitosa

400: datos inválidos

404: recurso no encontrado

500: error interno

👉 No se usa SELECT previo para evitar problemas de concurrencia.

🎨 Frontend – React
▶️ Instalación y ejecución
cd frontend
npm install
npm run dev
Corre en:

http://localhost:5173
🧠 Funcionalidades del Frontend
CRUD completo
Crear cliente

Editar cliente

Eliminar cliente (con confirmación)

Listar clientes desde la base de datos

🔍 Búsqueda en tiempo real
Filtra por:

Nombre

Documento

Correo

📄 Paginación
Control de páginas

Navegación anterior / siguiente

Reset automático al buscar

✅ Validaciones
🔸 Validaciones en tiempo real (input)
Nombre: mínimo 3 caracteres

Documento: solo números, mínimo 6 dígitos

Correo: formato válido

🔸 Validación global del formulario
El botón Crear se desactiva si hay errores

Validación final antes de enviar al backend

👉 Se evita enviar datos inválidos y se mejora la experiencia del usuario.

🧩 Decisiones Técnicas Clave (para sustentación)
Pool de conexiones para escalabilidad y rendimiento

CORS para permitir comunicación frontend-backend

Separación de responsabilidades (rutas, DB, UI)

Estado controlado en React

Validaciones duplicadas (frontend + backend) por seguridad

Formato de respuesta consistente (arrays en GET)

🧪 Pruebas con curl (Backend)
curl http://localhost:3000/api/clientes
curl -X POST http://localhost:3000/api/clientes \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Juan Perez","documento":"123456","correo":"juan@test.com"}'
📈 Estado del Proyecto
✔ Funcional
✔ Conectado a base de datos real
✔ Cumple requisitos de la prueba
✔ Código entendible y defendible
✔ Buenas prácticas aplicadas

🧠 Posibles mejoras futuras
Autenticación

Soft delete

Estados reales (activo/inactivo)

Tests unitarios

Mejoras visuales (animaciones, loaders)

👤 Autor
Harold Adso
Prueba Técnica – Desarrollo Web Full Stack