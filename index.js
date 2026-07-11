console.log("Servidor Express iniciado");
import 'dotenv/config';
import productsRouter from "./src/routes/products.routes.js";
import loginRoute from "./src/routes/auth.routes.js"
import express from 'express';
import cors from 'cors';
import { authentication } from './src/middleware/authentication.js';

const app = express();

// miMiddleware para permitir CORS
/*
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://example.com");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.header("Access-Control-Allow-Credentials", "true");
    next();
});
*/

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || origin === `http://localhost:${PORT}`) {
            callback(null, true);
        } else {
            callback(new Error("No permitido por CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use((req, res, next) => {
    console.log(`Datos recibidos: ${req.method} ${req.url}`);
    next();
})

app.use("/auth", loginRoute)

//puedo usar la autenticación acá
//app.use(authentication);

app.get("/ping", (req, res) => {
  res.send("pong").status(200);
});

app.get("/HTML", (req, res) => {
  res.send("<h1>Hola mundo desde HTML</h1>").status(200);
});

app.get("/JSON", (req, res) => {
    res.send({
        productos: [
            {nombre: "agua", precio: 1000},
            {nombre: "yerba", precio: 2500}
        ]
    }).status(200)
});

app.get("/items", (req, res) => {
    const category = req.query.category;
    const price = req.query.price;
    res.send(`Categoría: ${category}, Precio: ${price}`);
});

app.get("/item/:id", (req, res) => {
    const itemId = req.params.id;
    if (isNaN(itemId)) {
        return res.status(400).send("ID inválido");
    }
    res.send(`Devolviendo el item con ID: ${itemId}`);   
});

// Antes de acceder a las rutas, llamo a la fn de autenticación. 
// Antes de acceder a las rutas de producto necesito tener un token
//app.use(authentication, productsRouter);

app.use(productsRouter);


//app.use("/API", productsRouter);

app.use(function(req, res, next) {
    res.status(404)
    res.send('ruta no encontrada');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


// TO DO
/* revisar qué obtengo al hacer GET con Postman a http://localhost:3000/API/products
revisar qué obtengo al hacer GET con Postman a http://localhost:3000/ping
revisar qué obtengo al hacer GET con Postman a http://localhost:3000/HTML
revisar qué obtengo al hacer GET con Postman a http://localhost:3000/items?category=verduras&price=100
revisar qué obtengo al hacer GET con Postman a http://localhost:3000/item/123
revisar qué obtengo al hacer GET con Postman a http://localhost:3000/JSON
revisar qué obtengo al hacer GET con Postman a http://localhost:3000/endpoint-que-no-existe 

Los modelos no deben contener la logica de negocio. 
Su función es  simplemente gestionar los datos.

LOS VIDEOS SE ENCUENTRAN EN DISCORD > EN RECURSOS Y GRABACIONES 



*/

