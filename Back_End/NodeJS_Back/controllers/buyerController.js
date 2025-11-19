

const buyerService = require('../models/buyerModel');
// Get all buyers
async function getAllBuyer(req, res) {
    const buyers = await buyerService.getAllBuyers();
    res.json(buyers);
}


// Get full buyer by ID
//exports.getBuyerById = async (req, res) => {
async function getBuyerById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const buyer = await buyerService.getBuyerById(id);

        if (!buyer) {
            return res.status(404).json({ message: 'Buyer not found' });
        }

        res.json(buyer);
    } catch (error) {
        console.error('Error getting Buyer:', error);
        res.status(500).json({ message: 'Failed to fetch Buyer' });
    }
}

// Get basic buyer info (name, phone_number, address)
// exports.getBuyerBasicInfo = async (req, res) => {
async function getBuyerBasicInfo(req, res) {
    try {
        const id = parseInt(req.params.id);
        const buyer = await buyerService.getBuyerBasicInfo(id);

        if (!buyer) {
            return res.status(404).json({ message: 'Buyer not found' });
        }

        res.json(buyer);
    } catch (error) {
        console.error('Error getting basic info:', error);
        res.status(500).json({ message: 'Failed to fetch basic info' });
    }
}

// Create a new buyer
async function createBuyer(req, res) {
    try {
        const buyer = req.body;
        const newbuyer = await buyerService.createBuyer(buyer);
        res.status(201).json(newbuyer);
    } catch (error) {
        console.error('Error creating buyer:', error);
        res.status(500).json({ message: 'Failed to create buyer' });
    }
}

// Update buyer
async function updateBuyer(req, res) {
    try {
        const id = parseInt(req.params.id);
        const updated = await buyerService.updatebuyer(id, req.body);

        if (!updated) {
            return res.status(404).json({ message: 'buyer not found or update failed' });
        }

        res.json({ message: 'buyer updated successfully' });
    } catch (error) {
        console.error('Error updating buyer:', error);
        res.status(500).json({ message: 'Failed to update buyer' });
    }
}

// Delete buyer
async function deleteBuyer(req, res) {
    try {
        const id = parseInt(req.params.id);
        const deleted = await buyerservice.deletebuyer(id);

        if (!deleted) {
            return res.status(404).json({ message: 'buyer not found or delete failed' });
        }

        res.json({ message: 'buyer deleted successfully' });
    } catch (error) {
        console.error('Error deleting buyer:', error);
        res.status(500).json({ message: 'Failed to delete buyer' });
    }
}

module.exports = {
    getAllBuyer,
    getBuyerById,
    getBuyerBasicInfo,
    createBuyer,
    updateBuyer,
    deleteBuyer
};
