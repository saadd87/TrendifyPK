

const storeService = require('../models/storeModel');
const productService = require('../models/productModel');
const homeService = require('../models/homeModel');
const { json } = require('express');
// Get all sellers
// async function getAllFeatureProducts(req, res) {
//     try {
//         const data = await productService.getAllProducts(1); //Feature
//         res.json(data);
//     } catch (error) {
//         console.error('Error getting Products:', error);
//         res.status(500).json({ message: 'Failed to fetch Products' });
//     }
// }

// async function getProductReviews(req, res) {
//     try {
//         const id = parseInt(req.params.id);
//         const data = await homeService.getProductReviews(id);
//         res.json(data);
//     } catch (error) {
//         console.error('Error getting Products:', error);
//         res.status(500).json({ message: 'Failed to fetch Products' });
//     }
// }
async function getProductById(req, res) {
    try {
        const productId = parseInt(req.params.productId); // Get from route parameter

        if (!productId) {
            return res.status(400).json({ success: false, message: "Product ID is required." });
        }

        // Fetch paginated & filtered products
        const { products, totalCount } = await productService.getProductById(productId);
        // return json({
        //     data: products,
        //     count: totalCount
        // });
        // Attach reviews
        const productsWithReviews = await Promise.all(products.map(async (product) => {
            const reviews = await homeService.getProductReviews(product.ProductId);
            return {
                ...product,
                reviews: reviews || []
            };
        }));

        // Return paginated response
        res.json({
            data: productsWithReviews,
            page: 1,
            pageSize: 10,
            totalCount,
            totalPages: Math.ceil(totalCount / 10)
        });
    } catch (error) {
        console.error('Error getting products with reviews:', error);
        res.status(500).json({ message: 'Failed to fetch products with reviews' });
    }
}


async function getAllProducts(req, res) {
    try {
        const filterType = req.query.filterType?.trim() || 'all';
        const search = req.query.search?.trim() || '';
        const page = parseInt(req.query.page) || 1;
        const pageSize = parseInt(req.query.pageSize) || 10;
        const categoryId = parseInt(req.query.categoryId) || null;
        const productId = parseInt(req.query.productId) || null;

        // Fetch paginated & filtered products
        const { products, totalCount } = await productService.getAllProducts(filterType, search, page, pageSize, categoryId, productId);
        // return json({
        //     data: products,
        //     count: totalCount
        // });
        // Attach reviews
        const productsWithReviews = await Promise.all(products.map(async (product) => {
            const reviews = await homeService.getProductReviews(product.ProductId);
            return {
                ...product,
                reviews: reviews || [],
                ReviewCount: (reviews || []).length
            };
        }));

        //console.log('All Products', productsWithReviews)
        // Return paginated response
        res.json({
            data: productsWithReviews,
            page,
            pageSize,
            totalCount,
            totalPages: Math.ceil(totalCount / pageSize)
        });
    } catch (error) {
        console.error('Error getting products with reviews:', error);
        res.status(500).json({ message: 'Failed to fetch products with reviews' });
    }
}

// Get full seller by ID
//exports.getstoresById = async (req, res) => {
async function getAllStores(req, res) {
    try {
        const store = await storeService.getAllStores();

        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        res.json(store);
    } catch (error) {
        conSole.error('Error getting Store:', error);
        res.statuS(500).jSon({ meSSage: 'Failed to fetch Store' });
    }
}

async function getAllCategories(req, res) {
    try {
        const data = await homeService.getAllCategories();

        if (!data) {
            return res.status(404).json({ message: 'Category not found' });
        }

        res.json(data);
    } catch (error) {
        conSole.error('Error getting Category:', error);
        res.statuS(500).jSon({ meSSage: 'Failed to fetch Category' });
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

// Create a new seller
async function createStore(req, res) {
    try {
        const store = req.body;
        const newstore = await storeService.createStore(store);
        res.status(201).json(newstore);
    } catch (error) {
        console.error('Error creating Store:', error);
        res.status(500).json({ message: 'Failed to create Store' });
    }
}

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

async function checkoutCart(req, res) {


    const { BuyerId, receiverName, receiverAddress, CartItems, totalAmount, shippingCost, grandTotal, paymentMethod } = req.body;

    // Basic validation
    if (!BuyerId || !CartItems || CartItems.length === 0) {
        return res.status(400).json({ message: 'Invalid input data.' });
    }

    try {
        const result = await homeService.checkoutCart({
            BuyerId,
            receiverName,
            receiverAddress,
            CartItems,
            totalAmount,
            shippingCost,
            grandTotal,
            paymentMethod
        });

        if (!result) {
            return res.status(500).json({ message: 'Checkout failed.' });
        }

        res.status(200).json({
            message: 'Checkout successful.',
            orderDetails: result
        });
    } catch (error) {
        console.error('Error during checkout:', error);
        res.status(500).json({ message: 'Server error during checkout.' });
    }
}


async function ManageWishList(req, res) {
    const { Action, BuyerId, ProductId } = req.body;

    if (!Action || !BuyerId || !ProductId) {
        return res.status(400).json({ message: 'Missing required fields.' });
    }
    try {
        const created = await homeService.ManageWishList(req.body);

        if (!created) {
            return res.status(404).json({ message: 'Failed!' });
        }

        res.json({ created });
    } catch (error) {
        console.error('Error Wishlist:', error);
        res.status(500).json({ message: 'Failed to Wishlist' });
    }

}

// router.post("/send",

async function SendChatMessage(req, res) {
    const { SenderId, SenderRole, ReceiverId, ReceiverRole, Message } = req.body;

    if (!SenderId || !SenderRole || !Message) {
        return res.status(400).json({ message: 'Missing required fields.' });
    }
    try {
        const created = await homeService.SendChatMessage(req.body);

        if (!created) {
            return res.status(404).json({ message: 'Failed!' });
        }

        res.json({ created });
    } catch (error) {
        console.error('Error Wishlist:', error);
        res.status(500).json({ message: 'Failed to Wishlist' });
    }
}
// );

async function GetChatMessages(req, res) {
    try {
        const { SenderRole, SenderId } = req.query;
        const data = await homeService.GetChatMessages(req.query);

        res.json(data);
    } catch (err) {
        console.error("Get Messages Error:", err);
        res.status(500).send("Failed to get messages.");
    }
}

// POST /api/chat/mark-read
async function MarkReadMessage(req, res) {
    const { ReceiverRole } = req.body;
    try {
        console.log('ReceiverRole obj', ReceiverRole);
        const data = await homeService.MarkMessagesAsRead(ReceiverRole);
        res.json(data);
    } catch (err) {
        console.error("Mark Read Error:", err);
        res.status(500).send("Failed to mark messages as read.");
    }
}


module.exports = {
    // getAllStores,
    //getProductReviews,
    getAllProducts,
    checkoutCart,
    //getAllFeatureProducts,

    getStoreBasicInfo,
    createStore,
    updateStore,
    deleteStore,
    getProductById,
    ManageWishList,
    getAllCategories,
    SendChatMessage,
    GetChatMessages,
    MarkReadMessage
};