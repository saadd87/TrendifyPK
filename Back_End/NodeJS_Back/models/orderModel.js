const { poolPromise } = require('../db');
const sql = require('mssql');

async function getAllOrders() {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('OrderId', sql.Int, null)
        .execute('GetOrderDetails');
    return result.recordset;
}


async function getOrderById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('OrderId', sql.Int, id)
        .execute('GetOrderDetails');
    return result.recordset[0];
}

async function createOrder(order) {
    const { buyerId, totalAmount, status } = order;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('buyerId', sql.Int, buyerId)
        .input('totalAmount', sql.Decimal(10, 2), totalAmount)
        .input('status', sql.NVarChar, status)
        .query(`
           INSERT INTO AppOrder (BuyerId, TotalAmount, Status)
           OUTPUT INSERTED.*
           VALUES (@buyerId, @totalAmount, @status)
       `);
    return result.recordset[0];
}

async function createMultipleOrders(orders) {
    const pool = await poolPromise;
    const inserted = [];

    for (const order of orders) {
        const { buyerId, totalAmount, status } = order;
        const result = await pool.request()
            .input('buyerId', sql.Int, buyerId)
            .input('totalAmount', sql.Decimal(10, 2), totalAmount)
            .input('status', sql.NVarChar, status)
            .query(`
               INSERT INTO AppOrder (BuyerId, TotalAmount, Status)
               OUTPUT INSERTED.*
               VALUES (@buyerId, @totalAmount, @status)
           `);
        inserted.push(result.recordset[0]);
    }

    return inserted;
}

async function updateOrder(id, order) {
    const { totalAmount, status } = order;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('totalAmount', sql.Decimal(10, 2), totalAmount)
        .input('status', sql.NVarChar, status)
        .query(`
           UPDATE AppOrder
           SET TotalAmount = @totalAmount,
               Status = @status
           WHERE OrderId = @id
       `);
    return result.rowsAffected[0] > 0;
}

async function deleteOrder(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM AppOrder WHERE OrderId = @id');
    return result.rowsAffected[0] > 0;
}

module.exports = {
    getAllOrders,
    getOrderById,
    createOrder,
    createMultipleOrders,
    updateOrder,
    deleteOrder
};