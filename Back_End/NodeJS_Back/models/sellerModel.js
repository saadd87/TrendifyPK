const { poolPromise } = require('../db');

async function getAllSellers() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Sellers');
    return result.recordset;
}




async function getSellerById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', id)
        .query('SELECT * FROM Sellers WHERE seller_id = @id');
    return result.recordset[0];
}

async function getSellerBasicInfo(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', id)
        .query(`
           SELECT name, phone_number, address 
           FROM Sellers 
           WHERE seller_id = @id
       `);
    return result.recordset[0]; // returns basic info only
}


async function createSeller(seller) {
    const { companyName, address } = seller;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('companyName', sql.NVarChar, companyName)
        .input('address', sql.NVarChar, address)
        .query(`
           INSERT INTO Sellers (CompanyName)
           OUTPUT INSERTED.*
           VALUES (@companyName, @address)
       `);
    return result.recordset[0];
}

async function updateSeller(id, seller) {
    const { companyName, address } = seller;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('companyName', sql.NVarChar, companyName)
        .input('address', sql.NVarChar, address)
        .query(`
           UPDATE Sellers
           SET CompanyName = @companyName, Address = @address
           WHERE SellerId = @id
       `);
    return result.rowsAffected[0] > 0;
}

async function deleteSeller(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Sellers WHERE SellerId = @id');
    return result.rowsAffected[0] > 0;
}

module.exports = {
    getAllSellers,
    getSellerById,
    getSellerBasicInfo,
    createSeller,
    updateSeller,
    deleteSeller
};