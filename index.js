import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import productsRouter from "./src/routes/products.routes.js";
import loginRoutes from "./src/routes/auth.routes.js";

const app = express();

app.use(cors({
    /* origin: (origin, callback) => {
        if (!origin || origin === `http://localhost:${PORT}`) {
            callback(null, true);
        } else {
            callback(new Error("No permitido por CORS"));
        }
    }, */
    origin: ["*"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use((req, res, next) => {
    console.log(`Datos recibidos: ${req.method} ${req.url}`);
    next();
})

app.use("/auth", loginRoutes);

app.use("/api", productsRouter);

app.get("/", (req, res) => {
  res.status(200).send("<h1>Home page</h1><h2>Proyecto Final</h2>");
});

app.use(function(req, res, next) {
    res.status(404)
    res.send('ruta no encontrada');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
