//import { getAllProducts, getProductById } from "../controllers/products.controllers";
import { getAllProducts, getProductById} from "../models/products.models.js";

export const getProductByIdService = async (id) => {
    return await getProductById(id);
};

export const getProductsByFilters = async ({ categoria, precio}) => {
    if (categoria === undefined && precio === undefined){
        return await getAllProducts();
    }

    const products = await getAllProducts();

    return products.filter(product => {
        let match = true;

        if(categoria !== undefined) {
            match = match && product.categoria === categoria;
        }

        if (precio !== undefined){
            match = match && product.precio <= precio;
        }

        return match;
    });
};