# TechLab TP - Backend Node.js

Proyecto de Talento Tech.
Programa de gestión de productos. API [Fake Store API](https://fakestoreapi.com/docs). 
Realizada con fines educativos.

## Descripción

La aplicación recibe comandos por terminal (método HTTP, recurso y parámetros) y realiza peticiones a la API FakeStore.
La respuesta se muestra en consola.

Operaciones disponibles:

- **GET** — listar todos los productos o consultar uno por id
- **POST** — crear un producto
- **DELETE** — eliminar un producto por id

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (incluye `fetch` nativo)
- npm (incluido con Node.js)

## Instalación

```bash
git clone https://github.com/TU_USUARIO/techlab-tp-back-end-node.git
cd techlab-tp-back-end-node
```

### USO
Listar todos los productos: 
```npm run start GET products```

Obtener un producto por id: 
```npm run start GET products/<id>```
    Ejemplo: ```npm run start GET products/1```

Crear un producto: 
```npm run start POST products <title> <price> <category>```
    Ejemplo: npm run start POST products T-Shirt-Rex 300 remeras
    Si el título tiene espacios, usá comillas:
    ```npm run start POST products "T Shirt Rex" 300 remeras```

Eliminar un producto 
```npm run start DELETE products/<id>```
    Ejemplo: ```npm run start DELETE products/1```

### Estructura del proyecto
```bash
techlab-tp-back-end-node/
├── src/
│   └── index.js      # Lógica CLI y llamadas a la API
├── package.json
├── package-lock.json
└── .gitignore
API utilizada
Base URL: https://fakestoreapi.com/products
Documentación: https://fakestoreapi.com/docs
Nota: Fake Store API es una API de prueba. Las operaciones POST y DELETE simulan el comportamiento; los cambios pueden no persistir al consultar nuevamente el catálogo completo.
```

#### Manejo de errores
El programa valida argumentos y responde con mensajes donde:
- Faltan argumentos
- El Método o recurso no es soportado
- Tiene Id inválido o inexistente
- El precio inválido en el POST
- Errores de red o HTTP de la API

## Licencia
ISC