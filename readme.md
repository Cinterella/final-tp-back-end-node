# Proyecto Final

## Premisa

La aplicación debe permitir administrar un catálogo de productos mediante una API REST con lectura, creación, actualización y eliminación de datos, además de una capa de autenticación para proteger la información.

## Requerimientos clave

### 1. Configuración inicial
- Crear el proyecto con Node.js y npm.
- Configurar el archivo `package.json` con `"type": "module"`.
- Crear el punto de entrada `index.js`.
- Definir el script `start`.

### 2. Dependencias
Instalar:
- `express`
- `cors`
- `body-parser`
- `dotenv`
- `firebase`
- `jsonwebtoken`

### 3. Configuración del servidor
- Crear el servidor con Express.
- Configurar CORS para permitir peticiones desde el frontend.
- Configurar middleware para leer JSON en los body.
- Manejar rutas inexistentes con `404`.
- Definir variables de entorno en `.env`.

### 4. Rutas
- `GET /api/products` → devuelve todos los productos.
- `GET /api/products/:id` → devuelve un producto por ID.
- `POST /api/products/create` → crea un producto.
- `DELETE /api/products/:id` → elimina un producto.
- `POST /auth/login` → autentica usuario y devuelve un token Bearer.

### 5. Controladores, servicios y modelos
- Crear la capa de controladores y servicios para cada operación.
- Conectar la lógica con Firestore de Firebase.
- Guardar y consultar los productos en una colección en la nube.

### 6. Seguridad
- Configurar JWT.
- Crear un middleware de autenticación.
- Proteger las rutas que requieren acceso autorizado.

## Descripción

La aplicación recibe comandos por terminal (método HTTP, recurso y parámetros) y realiza peticiones a la API
La respuesta se muestra en consola.

Operaciones disponibles:

- **GET** — listar todos los productos o consultar uno por id
- **POST** — crear/editar un producto (disponible con autorización)
- **DELETE** — eliminar un producto por id (disponible con autorización)

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (incluye `fetch` nativo)
- npm (incluido con Node.js)

## Instalación

```bash
git clone https://github.com/Cinterella/final-tp-back-end-node.git
cd final-tp-back-end-node
```

### Estructura del proyecto

```bash
techlab-tp-back-end-node/
├── index.js
├── src/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── services/
├── package.json
└── .env
```

#### Manejo de errores

El programa valida argumentos y responde con mensajes donde:

- Faltan argumentos
- El Método o recurso no es soportado
- Tiene Id inválido o inexistente
- Errores de red o HTTP de la API

## Licencia

ISC