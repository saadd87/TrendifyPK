const sellerService = require('../models/sellerModel');
// Get all sellers
async function getAllSellers(req, res) {
    try {
        const sellers = await sellerService.getAllSellers();
        res.json(sellers);
    } catch (error) {
        console.error('Error getting sellers:', error);
        res.status(500).json({ message: 'Failed to fetch sellers' });
    }
}

// Get full seller by ID
exports.getSellerById = async (req, res) => {
    // async function getSellerById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const seller = await sellerService.getSellerById(id);

        if (!seller) {
            return res.status(404).json({ message: 'Seller not found' });
        }

        res.json(seller);
    } catch (error) {
        console.error('Error getting seller:', error);
        res.status(500).json({ message: 'Failed to fetch seller' });
    }
}

// Get basic seller info (name, phone_number, address)
exports.getSellerBasicInfo = async (req, res) => {
    // async function getSellerBasicInfo(req, res) {
    try {
        const id = parseInt(req.params.id);
        const seller = await sellerService.getSellerBasicInfo(id);

        if (!seller) {
            return res.status(404).json({ message: 'Seller not found' });
        }

        res.json(seller);
    } catch (error) {
        console.error('Error getting basic info:', error);
        res.status(500).json({ message: 'Failed to fetch basic info' });
    }
}

// Create a new seller
async function createSeller(req, res) {
    try {
        const seller = req.body;
        const newSeller = await sellerService.createSeller(seller);
        res.status(201).json(newSeller);
    } catch (error) {
        console.error('Error creating seller:', error);
        res.status(500).json({ message: 'Failed to create seller' });
    }
}

// Update seller
async function updateSeller(req, res) {
    try {
        const id = parseInt(req.params.id);
        const updated = await sellerService.updateSeller(id, req.body);

        if (!updated) {
            return res.status(404).json({ message: 'Seller not found or update failed' });
        }

        res.json({ message: 'Seller updated successfully' });
    } catch (error) {
        console.error('Error updating seller:', error);
        res.status(500).json({ message: 'Failed to update seller' });
    }
}

// Delete seller
async function deleteSeller(req, res) {
    try {
        const id = parseInt(req.params.id);
        const deleted = await sellerService.deleteSeller(id);

        if (!deleted) {
            return res.status(404).json({ message: 'Seller not found or delete failed' });
        }

        res.json({ message: 'Seller deleted successfully' });
    } catch (error) {
        console.error('Error deleting seller:', error);
        res.status(500).json({ message: 'Failed to delete seller' });
    }
}

// module.exports = {
//     getAllSellers,
//     getSellerById,
//     // getSellerBasicInfo,
//     createSeller,
//     updateSeller,
//     deleteSeller
// };


