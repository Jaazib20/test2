const express = require('express');
const router = express.Router();

module.exports = (checkApiKey) => {

// Data Store
let products = [
    { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics' },
    { id: 2, name: 'Coffee Maker', price: 49.99, category: 'Home' }
];

// GET all products (Public)
router.get('/', (req, res) => {
    res.json(products);
});

// GET single product by ID (Public)
router.get('/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    res.json(product);
});

// POST create a new product (Protected by API Key)
router.post('/', checkApiKey, (req, res) => {
    const { name, price, category } = req.body;

    // Input Validation
    if (!name || !price) {
        return res.status(400).json({
            error: 'Bad Request',
            message: 'Name and Price are required fields.'
        });
    }

    if (typeof price !== 'number' || price <= 0) {
        return res.status(400).json({
            error: 'Bad Request',
            message: 'Price must be a positive number.'
        });
    }

    const newProduct = {
        id: products.length + 1,
        name,
        price,
        category: category || 'Uncategorized'
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
});



// PUT update a product
router.put('/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);

    // 1. Check if resource exists
    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    // 2. Destructure inputs
    const { name, price, category } = req.body;

    // 3. Validate required fields
    if (!name || price === undefined || !category) {
        return res.status(400).json({
            message: 'Validation failed: name, price, and category are required.'
        });
    }

    // 4. Validate price data type
    if (typeof price !== 'number' || price < 0) {
        return res.status(400).json({
            message: 'Price must be a positive number.'
        });
    }

    // 5. Update fields
    product.name = name;
    product.price = price;
    product.category = category;

    res.json(product);
});


// DELETE a product
router.delete('/:id', (req, res) => {
    const productId = parseInt(req.params.id);

    const index = products.findIndex(p => p.id === productId);

    if (index === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(index, 1);

    res.status(204).send();
});


module.exports = router;
return router;
};
