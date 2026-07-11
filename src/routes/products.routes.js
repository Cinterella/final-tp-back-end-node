import express from 'express';
import { getAllProducts, getProductById } from "../controllers/products.controllers.js";
const router = express.Router();

router.get("/products", getAllProducts);
router.get("/products/:id", getProductById);

export default router;

/*

router.post("/products", (req, res) => {
    res.send("Producto creado correctamente");
});
import {createProduct, getAllProducts, getProductById, updateProduct} from "../controllers/products.controllers.js";
import {authentication} from "../middleware/authentication.js";

const router = express.Router();

router.get("/products", getAllProducts);

router.get("/products/:id", getProductById);

router.post("/products", authentication, createProduct);

router.put("/products/:id", updateProduct);

router.delete("/products/:id");

export default router;
*/