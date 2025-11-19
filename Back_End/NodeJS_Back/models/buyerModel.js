const { poolPromise } = require('../db');
const sql = require('mssql');

async function getAllBuyers() {
    const pool = await poolPromise;
    const result = await pool.request().execute('usp_GetAllBuyers');
    return result.recordset;
}

async function getProductReviews(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('ProductId', sql.Int, id)
        .execute('GetProductReviews');
    return result.recordset;
}

async function getBuyerById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM Buyers WHERE Id = @id');
    return result.recordset[0];
}

async function getBuyerBasicInfo(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', id)
        .query(`
           SELECT Name, Email, PhoneNumber, address AS Address
           FROM Buyers 
           WHERE Id = @id
       `);
    return result.recordset[0]; // returns basic info only
}


async function createBuyer(buyer) {
    const { buyerId, address } = buyer;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('buyerId', sql.Int, buyerId)
        .input('address', sql.NVarChar, address)
        .query(`
           INSERT INTO Buyers (BuyerId, Address)
           OUTPUT INSERTED.*
           VALUES (@buyerId, @address)
       `);
    return result.recordset[0];
}

async function updateBuyer(id, buyer) {
    const { address } = buyer;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('address', sql.NVarChar, address)
        .query(`
           UPDATE Buyers
           SET Address = @address
           WHERE BuyerId = @id
       `);
    return result.rowsAffected[0] > 0;
}

async function deleteBuyer(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Buyers WHERE BuyerId = @id');
    return result.rowsAffected[0] > 0;
}

module.exports = {
    getAllBuyers,
    getBuyerById,
    getBuyerBasicInfo,
    createBuyer,
    updateBuyer,
    deleteBuyer
};