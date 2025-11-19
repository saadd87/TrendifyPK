const orderService = require('../models/orderModel');
// Get all sellers
async function getAllOrders(req, res) {
    try {
        const Orders = await orderService.getAllOrders();
        res.json(Orders);
    } catch (error) {
        console.error('Error getting Orders:', error);
        res.status(500).json({ message: 'Failed to fetch Orders' });
    }
}

// Get full seller by ID
//exports.getOrdersById = async (req, res) => {
async function getOrderById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const order = await orderService.getOrderById(id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        console.error('Error getting order:', error);
        res.status(500).json({ message: 'Failed to fetch order' });
    }
}

// Get basic seller info (name, phone_number, address)
// exports.getOrderBasicInfo = async (req, res) => {
async function getOrderBasicInfo(req, res) {
    try {
        const id = parseInt(req.params.id);
        const order = await orderService.getOrderBasicInfo(id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);
    } catch (error) {
        console.error('Error getting Order basic info:', error);
        res.status(500).json({ message: 'Failed to fetch Order basic info' });
    }
}

// Create a new seller
async function createOrder(req, res) {
    try {
        const order = req.body;
        const newOrder = await orderService.createOrder(order);
        res.status(201).json(newOrder);
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Failed to create order' });
    }
}

// Update seller
async function updateOrder(req, res) {
    try {
        const id = parseInt(req.params.id);
        const updated = await orderService.updateOrder(id, req.body);

        if (!updated) {
            return res.status(404).json({ message: 'Seller not found or update failed' });
        }

        res.json({ message: 'Order updated successfully' });
    } catch (error) {
        console.error('Error updating Order:', error);
        res.status(500).json({ message: 'Failed to update Order' });
    }
}

// Delete seller
async function deleteOrder(req, res) {
    try {
        const id = parseInt(req.params.id);
        const deleted = await orderService.deleteOrder(id);

        if (!deleted) {
            return res.status(404).json({ message: 'Order not found or delete failed' });
        }

        res.json({ message: 'Order deleted successfully' });
    } catch (error) {
        console.error('Error deleting Order:', error);
        res.status(500).json({ message: 'Failed to delete seller' });
    }
}

module.exports = {
    getAllOrders,
    getOrderById,
    getOrderBasicInfo,
    createOrder,
    updateOrder,
    deleteOrder
};

