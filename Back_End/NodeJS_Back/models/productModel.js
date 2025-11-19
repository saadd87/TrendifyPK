const { poolPromise } = require('../db');
const sql = require('mssql');

async function getAllProducts(filterType = 'all', searchTerm = '', pageNumber = 1, pageSize = 10, categoryId = null) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('FilterType', sql.NVarChar, filterType)
        .input('SearchTerm', sql.NVarChar(100), searchTerm)
        .input('PageNumber', sql.Int, pageNumber)
        .input('PageSize', sql.Int, pageSize)
        .input('CategoryId', sql.Int, categoryId)
        .input('ProductId', sql.Int, null)
        .execute('GetFeaturedProductsWithDetails');

    return {
        products: result.recordset,
        totalCount: result.output?.TotalCount || 0
    };
}

async function getProductById(productId) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('FilterType', sql.NVarChar, 'all')
        .input('SearchTerm', sql.NVarChar(100), null)
        .input('PageNumber', sql.Int, 1)
        .input('PageSize', sql.Int, 10)
        .input('CategoryId', sql.Int, null)
        .input('ProductId', sql.Int, productId)
        .execute('GetFeaturedProductsWithDetails');

    return {
        products: result.recordset,
        totalCount: result.output?.TotalCount || 0
    };
}



async function createProductWithDetails(product) {
    const {
        productId,
        storeId,
        categoryId,
        productName,
        description,
        price,
        stockQuantity,
        specifications,     // Array of { specName, specValue }
        imageUrls,          // Array of strings (URLs)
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
    } = product;


    try {
        const pool = await poolPromise;

        // ✅ Safe parse specifications
        let parsedSpecifications = [];
        try {
            parsedSpecifications = Array.isArray(specifications)
                ? specifications
                : JSON.parse(specifications || '[]');
        } catch (err) {
            console.warn('Invalid specifications format:', err.message);
            parsedSpecifications = [];
        }

        // ✅ Build spec string safely
        const specString = parsedSpecifications
            .filter(spec => spec?.specName && spec?.specValue)
            .map(spec => `${spec.specName.trim()}: ${spec.specValue.trim()}`)
            .join(',') || null;

        // ✅ Safe image URL handling
        const safeImageUrls = Array.isArray(imageUrls)
            ? imageUrls.filter(Boolean)
            : [];

        const imageString = safeImageUrls.join(',') || null;


        const result = await pool.request()

            .input('ProductId', sql.Int, toNullableInt(product.productId))
            .input('StoreId', sql.Int, storeId)
            .input('CategoryId', sql.Int, categoryId)
            .input('ProductName', sql.NVarChar(255), productName)
            .input('Description', sql.NVarChar(sql.MAX), description)
            .input('Price', sql.Decimal(10, 2), price !== '' ? Number(price) : null)
            .input('StockQuantity', sql.Int, stockQuantity)
            .input('Specifications', sql.NVarChar(sql.MAX), specString)
            .input('ImageUrls', sql.NVarChar(sql.MAX), imageString)

            // New nullable inputs
            .input('FeaturedCheck', sql.Bit, featuredCheck)                 // e.g., true/false/null
            .input('TrendingCheck', sql.Bit, trendingCheck)
            .input('OldPrice', sql.Decimal(10, 2), oldPrice !== '' ? Number(oldPrice) : null)
            .input('NewPrice', sql.Decimal(10, 2), newPrice !== '' ? Number(newPrice) : null)
            .input('DiscountStartDate', sql.DateTime, discountStartDate)   // e.g., nullable date
            .input('DiscountEndDate', sql.DateTime, discountEndDate)
            .input('DiscountPercentage', sql.Decimal(5, 2), discountPercentage !== '' ? Number(discountPercentage) : null)
            .input('DiscountAmount', sql.Decimal(10, 2), discountAmount !== '' ? Number(discountAmount) : null)
            .input('FeatureIsActive', sql.Bit, featureIsActive)
            .input('TrendingIsActive', sql.Bit, trendingIsActive)

            .output('NewProductId', sql.Int)
            .execute('CreateProductWithDetails');



        return {
            success: true,
            productId: result.output.NewProductId
        };
    } catch (err) {
        console.error('Error creating product with details:', err);
        return {
            success: false,
            error: err.message
        };
    }
}

function toNullableInt(value) {
    if (
        value === undefined ||
        value === null ||
        value === '' ||
        value === 'undefined'
    ) return null;

    const num = Number(value);
    return isNaN(num) ? null : num;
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
            .input('ProductId', sql.Int, typeof productId === 'undefined' ? null : productId)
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
    getAllProducts,
    getProductById,
    createProductWithDetails,
    getAllDeliveryInfo,
    // createMultipleProducts,
    editProductWithImages,
    deleteProduct
};