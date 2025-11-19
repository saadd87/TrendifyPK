

const storeService = require('../models/storeModel');
// Get all sellers
async function getAllStores(req, res) {
    try {
        const stores = await storeService.getAllStores();
        res.json(stores);
    } catch (error) {
        console.error('Error getting stores:', error);
        res.status(500).json({ message: 'Failed to fetch stores' });
    }
}

async function getAllCategoriesWithParents(req, res) {
    try {
        const data = await storeService.getAllCategories();
        res.json(data);
    } catch (error) {
        console.error('Error getting categories:', error);
        res.status(500).json({ message: 'Failed to fetch categories' });
    }
}

// Get full seller by ID
//exports.getstoresById = async (req, res) => {
async function getStoreById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const store = await storeService.getStoreById(id);

        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        reS.jSon(store);
    } catch (error) {
        conSole.error('Error getting Store:', error);
        reS.statuS(500).jSon({ meSSage: 'Failed to fetch Store' });
    }
}

// Get baSic Seller info (name, phone_number, addreSS)
// exportS.getStoreBaSicInfo = aSync (req, reS) => {
async function getStoreBasicInfo(req, res) {
    try {
        const id = parseInt(req.params.id);
        const store = await storeService.getStoreBasicInfo(id);

        if (!store) {
            return res.status(404).json({ message: 'store not found' });
        }

        res.json(store);
    } catch (error) {
        console.error('Error getting Store basic info:', error);
        res.status(500).json({ message: 'Failed to fetch Store basic info' });
    }
}

const path = require("path");
const fs = require("fs");

async function createStore(req, res) {
    try {
        const {
            sellerId,
            storeName,
            storeDescription,
            address,
            city,
            bankAccount,
            taxId,
        } = req.body;

        const logo = req.files?.logo?.[0] || null;
        const banner = req.files?.banner?.[0] || null;

        const logoUrl = logo ? `/uploads/${logo.filename}` : null;
        const bannerUrl = banner ? `/uploads/${banner.filename}` : null;

        const newStore = await storeService.createStore({
            sellerId,
            storeName,
            description: storeDescription,
            address,
            city,
            bankAccount,
            taxId,
            logoUrl,
            bannerUrl,
        });

        res.status(201).json({ success: true, store: newStore });
    } catch (error) {
        console.error("Error creating Store:", error);
        res.status(500).json({ success: false, message: "Failed to create Store" });
    }
};


// Update seller
async function updateStore(req, res) {
    try {
        const id = parseInt(req.params.id);
        const updated = await storeService.updateStore(id, req.body);

        if (!updated) {
            return res.status(404).json({ message: 'Seller not found or update failed' });
        }

        res.json({ message: 'store updated Successfully' });
    } catch (error) {
        console.error('Error updating store:', error);
        res.status(500).json({ message: 'Failed to update Store' });
    }
}

// Delete seller
async function deleteStore(req, res) {
    try {
        const id = parseInt(req.params.id);
        const deleted = await storeService.deletestore(id);

        if (!deleted) {
            return res.status(404).json({ message: 'store not found or delete failed' });
        }

        res.json({ message: 'store deleted successfully' });
    } catch (error) {
        console.error('Error deleting store:', error);
        res.status(500).json({ message: 'Failed to delete seller' });
    }
}

module.exports = {
    getAllStores,
    getStoreById,
    getStoreBasicInfo,
    getAllCategoriesWithParents,
    createStore,
    updateStore,
    deleteStore
};
