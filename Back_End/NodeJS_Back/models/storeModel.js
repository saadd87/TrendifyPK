const { poolPromise } = require('../db');
const sql = require('mssql');

async function getAllStores() {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('StoreId', sql.Int, null)
        .execute('GetAllStores');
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
    const {
        sellerId,
        storeName,
        description,
        address,
        city,
        bankAccount,
        taxId,
        logoUrl,
        bannerUrl,
    } = store;

    const pool = await poolPromise;
    const result = await pool.request()
        .input("sellerId", sql.Int, sellerId)
        .input("storeName", sql.NVarChar, storeName)
        .input("description", sql.NVarChar, description)
        .input("address", sql.NVarChar, address)
        .input("city", sql.NVarChar, city)
        .input("bankAccount", sql.NVarChar, bankAccount)
        .input("taxId", sql.NVarChar, taxId)
        .input("logoUrl", sql.NVarChar, logoUrl)
        .input("bannerUrl", sql.NVarChar, bannerUrl)
        .execute("CreateStore");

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

module.exports = {
    getAllStores,
    getStoreById,
    getAllCategories,
    createStore,
    updateStore,
    deleteStore
};