

const productService = require('../models/productModel');
// Get all sellers
async function getAllProducts(req, res) {
    try {
        const products = await productService.getAllproducts();
        res.json(products);
    } catch (error) {
        console.error('Error getting Products:', error);
        res.status(500).json({ message: 'Failed to fetch Products' });
    }
}

async function getAllCategoriesWithParents(req, res) {
    try {
        const data = await productService.getAllCategories();
        res.json(data);
    } catch (error) {
        console.error('Error getting categories:', error);
        res.status(500).json({ message: 'Failed to fetch categories' });
    }
}

// Get full seller by ID
//exports.getProductsById = async (req, res) => {
async function getProductById(req, res) {
    try {
        const id = parseInt(req.params.id);
        const Product = await productService.getProductById(id);

        if (!Product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        reS.jSon(Product);
    } catch (error) {
        conSole.error('Error getting Product:', error);
        reS.statuS(500).jSon({ meSSage: 'Failed to fetch Product' });
    }
}

// Get baSic Seller info (name, phone_number, addreSS)
// exportS.getProductBaSicInfo = aSync (req, reS) => {
async function getProductBasicInfo(req, res) {
    try {
        const id = parseInt(req.params.id);
        const Product = await productService.getProductBasicInfo(id);

        if (!Product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json(Product);
    } catch (error) {
        console.error('Error getting Product basic info:', error);
        res.status(500).json({ message: 'Failed to fetch Product basic info' });
    }
}

const path = require("path");

async function createProduct(req, res) {
    try {
        const {
            productId,
            storeId,
            categoryId,
            productName,
            description,
            price,
            stockQuantity,
            specifications,
            featuredCheck,
            trendingCheck,
            oldPrice,
            newPrice,
            discountStartDate,
            discountEndDate,
            discountPercentage,
            discountAmount,
            featureIsActive,
            trendingIsActive
        } = req.body;

        // ✅ Parse specifications if needed
        const parsedSpecs = JSON.parse(req.body.specifications || "[]");

        const imageUrls = [];
        if (req.files && req.files.images) {
            req.files.images.forEach(file => {
                imageUrls.push(`${req.protocol}://${req.get('host')}/uploads/${file.filename}`);
                //imageUrls.push(`E:/Projects/NodeJS/uploads/${file.filename}`);
            });
        }


        // Now pass everything to model
        const result = await productService.createProductWithDetails({
            productId,
            storeId,
            categoryId,
            productName,
            description,
            price,
            stockQuantity,
            specifications: parsedSpecs,
            imageUrls, // Pass array of URLs
            featuredCheck,
            trendingCheck,
            oldPrice,
            newPrice,
            discountStartDate,
            discountEndDate,
            discountPercentage,
            discountAmount,
            featureIsActive,
            trendingIsActive
        });

        res.status(200).json(result);
    } catch (error) {
        console.error("Error creating product:", error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};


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
    getAllProducts,
    getProductById,
    getProductBasicInfo,
    getAllCategoriesWithParents,
    createProduct,
    updateProduct,
    deleteProduct,
    getDeliveryInfo
};