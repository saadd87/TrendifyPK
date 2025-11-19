const express = require('express');
const router = express.Router();

// Import the controller
const sellerController = require('../controllers/sellerController');
const buyerController = require('../controllers/buyerController');
const orderController = require('../controllers/orderController');
const storeController = require('../controllers/storeController');
const homeController = require('../controllers/homeController');
const productController = require('../controllers/productController');
const cartController = require('../controllers/cartController');
const multer = require("multer");

// Configure file upload
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const upload = multer({ storage });

// Define routes
router.get('/seller/:id/basic-info', sellerController.getSellerBasicInfo);
router.get('/seller/:id/detail-info', sellerController.getSellerById);

router.get('/buyer/all-buyers-custom', buyerController.getAllBuyer);
router.get('/buyer/:id/basic-info', buyerController.getBuyerBasicInfo);
router.get('/buyer/:id/detail-info', buyerController.getBuyerById);

router.get('/order/all-orders', orderController.getAllOrders);
router.get('/store/all-stores', storeController.getAllStores);

// ✅ Updated store creation with file uploads
router.post(
    '/store/createStore',
    upload.fields([
        { name: 'logo', maxCount: 1 },
        { name: 'banner', maxCount: 1 },
    ]),
    storeController.createStore
);

router.post(
    "/product/create",
    upload.fields([{ name: "images", maxCount: 5 }]),
    productController.createProduct
);

router.get('/store/categories', storeController.getAllCategoriesWithParents);

router.post('/home/all-products', homeController.getAllProducts);
router.get('/product/get-product-by-id/:productId', homeController.getProductById);
//router.post('/product/create-product', productController.createProduct);
router.post('/product/update', productController.updateProduct);
router.delete('/product/delete/:id', productController.deleteProduct);
router.get('/product/delivery-info', productController.getDeliveryInfo);

router.get('/store/get-store-by-id/:storeId', storeController.getStoreById);
router.get('/store/getAllStores', storeController.getAllStores);
router.get('/category/getAllCategories', homeController.getAllCategories);


router.post('/cart/create', cartController.Create);
router.get('/cart/getCartItemsByBuyerId/:buyerId', cartController.getCartItemsByBuyerId);
router.post('/cart/checkout', homeController.checkoutCart);
router.post('/home/wishList', homeController.ManageWishList);

router.post('/home/send-chat-message', homeController.SendChatMessage);
router.get('/home/get-chat-messages', homeController.GetChatMessages);
router.post('/chat/mark-read', homeController.MarkReadMessage);




module.exports = router;
