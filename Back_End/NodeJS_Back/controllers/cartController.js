
const cartService = require('../models/cartModel');

async function getCartItemsByBuyerId(req, res) {
    const buyerId = parseInt(req.params.buyerId);

    if (isNaN(buyerId)) {
        return res.status(400).json({ message: 'Invalid Buyer ID' });
    }
    try {
        const data = await cartService.GetCartItemsByBuyerId(buyerId);
        res.json(data);
    } catch (error) {
        console.error('Error getting CartItems:', error);
        res.status(500).json({ message: 'Failed to fetch CartItems' });
    }
}


async function Create(req, res) {
    try {
        const cart = req.body;
        const newCart = await cartService.Create(cart);
        res.status(201).json(newCart);
    } catch (error) {
        console.error('Error creating Cart:', error);
        res.status(500).json({ message: 'Failed to create Cart' });
    }
}

// Update seller
async function updateProduct(req, res) {
    try {
        // const id = parseInt(req.params.id);
        const updated = await productService.editProductWithImages(req.body);

        if (!updated) {
            return res.status(404).json({ message: 'Product not found or update failed!' });
        }

        res.json({ message: 'Product updated Successfully' });
    } catch (error) {
        console.error('Error updating Product:', error);
        res.status(500).json({ message: 'Failed to update Product' });
    }
}

// Delete seller
async function deleteProduct(req, res) {
    try {
        const id = parseInt(req.params.id);
        const deleted = await productService.deleteProduct(id);

        if (!deleted) {
            return res.status(404).json({ message: 'Product not found or delete failed' });
        }

        res.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting Product:', error);
        res.status(500).json({ message: 'Failed to delete product' });
    }
}

async function getDeliveryInfo(req, res) {
    try {
        const data = await productService.getAllDeliveryInfo();
        res.status(200).json(data); // Use 200 for GET requests
    } catch (error) {
        console.error('Error fetching delivery info:', error);
        res.status(500).json({ message: 'Failed to get delivery info!' }); // Fix comma to dot
    }
}

module.exports = {
    getCartItemsByBuyerId,
    Create,
    updateProduct,
    deleteProduct,
    getDeliveryInfo
};
