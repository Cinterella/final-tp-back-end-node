//import { getAllProducts, getProductById } from "../controllers/products.controllers";
//import { getAllProducts, getProductById} from "../models/products.models.js";
import { readDocuments, readDocument, createDocument, updateDocument, deleteDocument } from "../models/firestore.models.js";

export const createProductService = async (producto) => {
    return await createDocument("productos", producto)
}

export const deleteProductService = async (id) => {
    return deleteDocument("productos", id)
}

export const updateProductService = async (id, data) => {
    return await updateDocument("productos", id, data)
}

export const getProductByIdService = async (id) => {
    //return await getProductById(id);
    return await readDocument("productos", id);
};

export const getProductsByFilters = async ({ categoria, precio}) => {
    if (categoria === undefined && precio === undefined){
        return await readDocuments("productos");
    }

    const products = await readDocuments("productos");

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