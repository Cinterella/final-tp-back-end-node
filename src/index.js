const API_PRODUCTS = 'https://fakestoreapi.com/products'

async function getProducts() {
    const response = await fetch(API_PRODUCTS)

    if(!response.ok) {
        throw new Error(`Error al obtener los productos: ${response.status}`)
    }

    return response.json()
}

async function getProductById(id) {
    const response = await fetch(`${API_PRODUCTS}/${id}`)
    if (!response.ok) { 
        if(response.status === 404) {
            throw new Error(`Producto con id: ${id} no encontrado`)
        }
        throw new Error(`Error al obtener el producto: ${response.status}`)
    }
    return response.json()
}

async function createProduct({ title, price, category}) {
    const response = await fetch(API_PRODUCTS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, price, category }),
    })

    if (!response.ok) {
        throw new Error(`Error al crear el producto: ${response.status}`)
    }

    return response.json()
}

async function deleteProductById(id) {
    const response = await fetch(`${API_PRODUCTS}/${id}`, {
        method: 'DELETE',
    })
    if (!response.ok) {
        if (response.status === 404){
            throw new Error(`Producto con id: ${id} no encontrado`)
        }
        throw new Error(`Error al eliminar el producto: ${response.status}`)
    }

    return response.json()
}

async function main() {
    const [method, resourcePath, title, priceStr, category] = process.argv.slice(2)

    if(!method || !resourcePath) {
        console.error('Ejemplo de uso: npm run start -- GET products')
        console.error('Ejemplo de uso: npm run start -- GET products/1')
        console.error('Ejemplo de uso: npm run start -- POST products <title> <price> <category>')
        console.error('Ejemplo de uso: npm run start -- DELETE products/<id>')

        process.exit(1)
    }

    const parts = resourcePath.split('/')
    const resource = parts[0]?.toLowerCase()
    const productId = parts[1]

    const httpMethod = method.toUpperCase()
    if(resource !== 'products'){
        console.error("Recurso no soportado. Usá 'products'")
        process.exit(1)
    }
    if (httpMethod !== 'GET' && httpMethod !== 'POST' && httpMethod !== 'DELETE') {
        console.error("Método no soportado. Usá 'GET', 'POST' o 'DELETE'")
        process.exit(1)
    }

    let id 
    if(productId !== undefined) {
        id = Number(productId)
        if(!Number.isInteger(id) || id < 1) {
            console.error('El id de producto debe ser mayor o igual a 1')
            process.exit(1)
        }
    }

    let price
    if (httpMethod === 'POST') {
        if (productId !== undefined) {
            console.error('POST no usa id en la ruta. Usá: POST products <title> <price> <category>')
            process.exit(1)
        }
        if (!title || !priceStr || !category) {
            console.error('Ejemplo: npm run start -- POST products T-Shirt-Rex 300 remeras')
            process.exit(1)
        }
        price = Number(priceStr)
        if (!Number.isFinite(price) || price <= 0) {
            console.error('El precio debe ser un número mayor a 0')
            process.exit(1)
        }
    }

    if (httpMethod === 'DELETE') {
        if (productId === undefined) {
            console.error('DELETE requiere id. Usá: npm run start -- DELETE products/<id>')
            process.exit(1)
        }
    }

    try {
        if (httpMethod === 'POST') {
            const product = await createProduct({ title, price, category })
            console.log(`************************************************\nNuevo producto creado correctamente\n************************************************`)
            console.log(JSON.stringify(product, null, 2))
        } else if (httpMethod === 'DELETE') {
            const product = await deleteProductById(id)
            console.log(`************************************************\nProducto eliminado correctamente (id: ${id})\n************************************************`)
            console.log(JSON.stringify(product, null, 2))
        } else if(productId !== undefined) {
            const product = await getProductById(id)
            console.log(`************************************************\nDetalle de producto con (id: ${id})\n************************************************`)
            console.log(JSON.stringify(product, null, 2))
        } else {
            const products = await getProducts()
            console.log(`************************************************\nLista completa de productos\n************************************************`)
            console.log(JSON.stringify(products, null, 2))
        }
    } catch (error) {
        console.error('No se pudo completar la operación:', error.message)
        process.exit(1)
    }
}

main()