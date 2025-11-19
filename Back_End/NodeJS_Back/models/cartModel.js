const { poolPromise } = require('../db');
const sql = require('mssql');

async function GetCartItemsByBuyerId(buyerId) {
    //const buyerId = parseInt(req.params.buyerId);
    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('BuyerId', sql.Int, buyerId)
            .execute('GetCartItemsByBuyerId');

        return result.recordset;
    } catch (error) {
        return {
            success: false,
            error: err.message
        };
    }
}


async function getProductById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM Product WHERE ProductId = @id');
    return result.recordset[0];
}

async function Create(cart) {
    const { buyerId, productId, quantity } = cart;

    if (!buyerId || !productId || !quantity || quantity <= 0) {
        return res.status(400).json({ message: 'Invalid input data' });
    }

    try {
        const pool = await poolPromise;

        const res = await pool.request()
            .input('BuyerId', sql.Int, buyerId)
            .input('ProductId', sql.Int, productId)
            .input('Quantity', sql.Int, quantity)
            .execute('AddOrUpdateCartItem');

        return {
            success: true,
            message: 'Item added / updated successfully'
        };
        // res.status(200).json({ message: 'Item added/updated successfully' });
    } catch (err) {
        console.error('Error executing AddOrUpdateCartItem:', err);
        //res.status(500).json({ message: 'Internal server error', error: err.message });
        return {
            success: false,
            error: err.message
        };
    }
}


// async function createMultipleProducts(products) {
//     const pool = await poolPromise;
//     const inserted = [];

//     for (const p of products) {
//         const { storeId, categoryId, productName, description, price, stockQuantity, imageUrl } = p;
//         const result = await pool.request()
//             .input('storeId', sql.Int, storeId)
//             .input('categoryId', sql.Int, categoryId)
//             .input('productName', sql.NVarChar, productName)
//             .input('description', sql.NVarChar, description)
//             .input('price', sql.Decimal(10, 2), price)
//             .input('stockQuantity', sql.Int, stockQuantity)
//             .input('imageUrl', sql.NVarChar, imageUrl)
//             .query(`
//                 INSERT INTO Product (StoreId, CategoryId, ProductName, Description, Price, StockQuantity, ImageUrl)
//                 OUTPUT INSERTED.*
//                 VALUES (@storeId, @categoryId, @productName, @description, @price, @stockQuantity, @imageUrl)
//             `);
//         inserted.push(result.recordset[0]);
//     }

//     return inserted;
// }

async function editProductWithImages(product) {
    const {
        productId,
        storeId,
        categoryId,
        productName,
        description,
        price,
        stockQuantity,
        specifications,
        imageUrls // array of URLs
    } = product;

    const commaSeparatedUrls = imageUrls.join(',');

    try {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('ProductId', sql.Int, productId)
            .input('StoreId', sql.Int, storeId)
            .input('CategoryId', sql.Int, categoryId)
            .input('ProductName', sql.NVarChar, productName)
            .input('Description', sql.NVarChar(sql.MAX), description)
            .input('Price', sql.Decimal(10, 2), price)
            .input('StockQuantity', sql.Int, stockQuantity)
            .input('Specifications', sql.NVarChar(sql.MAX), specifications)
            .input('ImageUrls', sql.NVarChar(sql.MAX), commaSeparatedUrls)
            .execute('EditProductWithImages'); // stored procedure name

        return { success: true, message: 'Product updated successfully.' };
    } catch (error) {
        console.error('Error editing product:', error);
        return { success: false, message: 'Failed to update product.', error };
    }
}

async function deleteProduct(productId) {
    try {
        const pool = await poolPromise;

        const result = await pool.request()
            .input('ProductId', sql.Int, productId)
            .execute('DeleteProduct');

        return { success: true, message: 'Product deleted successfully.' };
    } catch (err) {
        // Optional: Check for "Product not found" error from RAISERROR
        if (err.message.includes('does not exist')) {
            return false;
        }
        console.error('DB Error in deleteProduct:', err);
        throw err;
    }
}


async function getAllDeliveryInfo() {

    const pool = await poolPromise;
    const result = await pool.request()
        // .input('id', sql.Int, id)
        .query('SELECT * FROM DeliveryInfo');
    return result.recordset[0];
}


module.exports = {
    GetCartItemsByBuyerId,
    getProductById,
    Create,
    getAllDeliveryInfo,
    // createMultipleProducts,
    editProductWithImages,
    deleteProduct
};