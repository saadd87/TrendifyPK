const { poolPromise } = require('../db');
const sql = require('mssql');

async function getProductReviews(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('ProductId', sql.Int, id)
        .execute('GetProductReviews');
    return result.recordset;
}

async function getAllCategories() {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('ParentCategoryId', sql.Int, null)
        .input('CategoryName', sql.NVarChar, null)
        .execute('GetAllCategoriesWithParent');
    return result.recordset;
}

//GetAllStores
async function getStoreById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('StoreId', sql.Int, id)
        .execute('GetAllStores');
    return result.recordset;
}

async function createStore(store) {
    const { sellerId, storeName, description } = store;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('sellerId', sql.Int, sellerId)
        .input('storeName', sql.NVarChar, storeName)
        .input('description', sql.NVarChar, description)
        .query(`
           INSERT INTO Store (SellerId, StoreName, Description)
           OUTPUT INSERTED.*
           VALUES (@sellerId, @storeName, @description)
       `);
    return result.recordset[0];
}

async function updateStore(id, store) {
    const { storeName, description } = store;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('storeName', sql.NVarChar, storeName)
        .input('description', sql.NVarChar, description)
        .query(`
           UPDATE Store
           SET StoreName = @storeName, Description = @description
           WHERE StoreId = @id
       `);
    return result.rowsAffected[0] > 0;
}

async function deleteStore(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Store WHERE StoreId = @id');
    return result.rowsAffected[0] > 0;
}
async function checkoutCart(cart) {
    const { BuyerId, receiverName, receiverAddress, CartItems, totalAmount, shippingCost, grandTotal, paymentMethod } = cart;

    try {
        const pool = await poolPromise;
        const request = pool.request();

        // Required input
        request.input('BuyerId', sql.Int, BuyerId);

        request.input('PaymentMethod', sql.VarChar(50), paymentMethod);
        // Total calculation
        const TotalAmount = CartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        request.input('TotalAmount', sql.Decimal(18, 2), TotalAmount);

        // Optional inputs for discount and VAT
        request.input('ShippingCost', sql.Decimal(18, 2), shippingCost ?? null);
        request.input('GrandTotal', sql.Decimal(18, 2), grandTotal ?? null);

        const shippingTVP = new sql.Table('ShippingAddressType');
        shippingTVP.columns.add('ReceiverName', sql.NVarChar(100));
        shippingTVP.columns.add('AddressLine1', sql.NVarChar(255));
        shippingTVP.columns.add('PhoneNumber', sql.NVarChar(20));
        shippingTVP.columns.add('AddressLine2', sql.NVarChar(255));
        shippingTVP.columns.add('City', sql.NVarChar(100));
        shippingTVP.columns.add('State', sql.NVarChar(100));
        shippingTVP.columns.add('PostalCode', sql.NVarChar(20));
        shippingTVP.columns.add('Country', sql.NVarChar(100));

        // Example data mapping from `cart.ShippingAddress`
        const sa = cart.ShippingAddress;

        shippingTVP.rows.add(
            receiverName,
            receiverAddress,
            null,
            null,
            null,
            null,
            null,
            null
        );
        console.log('Shipping Address', shippingTVP);
        request.input('ShippingAddress', shippingTVP);

        const cartItemsTable = new sql.Table('OrderItemsType'); // or your actual TVP name
        cartItemsTable.columns.add('ProductId', sql.Int);
        cartItemsTable.columns.add('ProductName', sql.NVarChar(100));
        cartItemsTable.columns.add('Quantity', sql.Int);
        cartItemsTable.columns.add('Price', sql.Decimal(18, 2));
        cartItemsTable.columns.add('Size', sql.NVarChar(50));
        cartItemsTable.columns.add('Color', sql.NVarChar(50));

        const items = CartItems;

        for (const item of items) {
            const quantity = item.Quantity;
            // const unitPrice = item.UnitPrice;
            // const discount = item.DiscountAmount ?? 0;
            // const vat = item.VATAmount ?? 0;

            // const subtotal = quantity * unitPrice;
            // const total = subtotal + vat - discount;

            cartItemsTable.rows.add(
                item.ProductId,
                item.ProductName || '', // default to empty
                item.Price,
                quantity,
                item.Size,
                item.Color
                // subtotal,
                // total
            );
        }

        request.input('OrderItems', cartItemsTable);

        // Execute stored procedure
        const result = await request.execute('CheckoutCart');
        return result.recordset?.[0] || null;

    } catch (error) {
        console.error('checkoutCart error:', error);
        return null;
    }
}



async function ManageWishList(wishList) {
    try {
        const { Action, BuyerId, ProductId } = wishList;
        // Connect to SQL Server
        const pool = await poolPromise;

        // Call stored procedure
        const result = await pool.request()
            .input('Action', sql.NVarChar(20), Action)
            .input('BuyerId', sql.Int, BuyerId)
            .input('ProductId', sql.Int, ProductId)
            .execute('ManageWishlistSimple');

        return {
            success: true,
            message: 'Updated successful!',
            data: result.recordset?.[0]
        };
        // const output = result.recordset?.[0] || { message: 'No response from procedure.' };
        // res.json(output);

    } catch (err) {
        console.error('SQL Error:', err);
        return {
            message: 'failed!',
            error: err.message
        };
        // res.status(500).json({ message: 'Server error', error: err.message });
    }
}


async function SendChatMessage(msg) {
    try {
        const { SenderId, SenderRole, ReceiverId, ReceiverRole, Message } = msg;
        // Connect to SQL Server
        const pool = await poolPromise;
        console.log('send message', msg);
        // Call stored procedure
        const result = await pool.request()
            .input("SenderId", sql.Int, SenderId)
            .input("SenderRole", sql.VarChar(20), SenderRole)
            .input("ReceiverId", sql.Int, ReceiverId || null)
            .input("ReceiverRole", sql.VarChar(20), ReceiverRole || null)
            .input("Message", sql.NVarChar(sql.MAX), Message)
            .execute("usp_SendChatMessage");

        return {
            success: true,
            message: 'Updated successful!',
            data: result.recordset?.[0]
        };
        // const output = result.recordset?.[0] || { message: 'No response from procedure.' };
        // res.json(output);

    } catch (err) {
        console.error('SQL Error:', err);
        return {
            message: 'failed!',
            error: err.message
        };
        // res.status(500).json({ message: 'Server error', error: err.message });
    }
}

async function GetChatMessages(msg) {
    try {
        const { SenderId, LoggedInUserRole, ReceiverId } = msg;

        console.log('GetChatMessages', msg);
        // Connect to SQL Server
        const pool = await poolPromise;
        const result = await pool.request()
            .input("SenderId", sql.Int, SenderId === '' ? null : SenderId)
            .input("LoggedInUserRole", sql.VarChar(20), LoggedInUserRole === '' ? null : LoggedInUserRole)
            .input("ReceiverId", sql.Int, ReceiverId === '' ? null : ReceiverId)

            .execute('usp_GetChatMessages');
        return result.recordset;

    } catch (err) {
        console.error('SQL Error:', err);
        return {
            message: 'failed!',
            error: err.message
        };
        // res.status(500).json({ message: 'Server error', error: err.message });
    }
}



async function MarkMessagesAsRead(msg) {
    try {
        const { ReceiverRole } = msg;
        // Connect to SQL Server
        const pool = await poolPromise;
        const result = await pool.request()
            .input("ReceiverRole", sql.VarChar(20), msg)
            .execute("usp_MarkMessagesAsRead");
        //res.status(200).send("Messages marked as read.");
        return {
            success: true,
            message: 'Messages marked as read.'
        };

    } catch (err) {
        console.error('SQL Error:', err);
        return {
            message: 'failed!',
            error: err.message
        };
        // res.status(500).json({ message: 'Server error', error: err.message });
    }
}


module.exports = {
    getProductReviews,
    checkoutCart,
    ManageWishList,
    getStoreById,
    getAllCategories,
    SendChatMessage,
    GetChatMessages,
    MarkMessagesAsRead
    // createStore,
    // updateStore,
    // deleteStore
};

