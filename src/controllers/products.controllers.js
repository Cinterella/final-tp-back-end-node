import { getProductByIdService, getProductsByFilters } from "../services/products.service.js";

export const getProductById = async (req, res) => {
    try {
        const id = req.params.id;
        if (!id){
            return res.status(400).json({message: 'ID del producto es requerido'});
        }
        const product = await getProductByIdService(id);
        if (product) {
            res.status(200).json(product);
        } else {
            res.status(404).json({ message: "Producto no encontrado" });
        }
    } catch (error) {
        res.status(500).json({ message: "Error al obtener el producto" });
    }
};

export const getAllProducts = async (req, res) => {
    try {
        const categoryQuery = req.query.categoria;
        const priceQuery = req.query.precio;
        //let price = undefined;
        const products = await getProductsByFilters({ categoria: categoryQuery, precio: priceQuery});

        if (products.length === 0) {
            return res.status(404).json({ error: 'No se encontraron productos con esos filtros'});
        }
        
        return res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Error interno del servidor" });
    }
};