const { poolPromise } = require('../db');
const sql = require('mssql');

async function getAllCategories() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Category');
    return result.recordset;
}

async function getCategoryById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('SELECT * FROM Category WHERE CategoryId = @id');
    return result.recordset[0];
}

async function createCategory(category) {
    const { categoryName, parentCategoryId = null } = category;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('categoryName', sql.NVarChar, categoryName)
        .input('parentCategoryId', sql.Int, parentCategoryId)
        .query(`
           INSERT INTO Category (CategoryName, ParentCategoryId)
           OUTPUT INSERTED.*
           VALUES (@categoryName, @parentCategoryId)
       `);
    return result.recordset[0];
}

async function createMultipleCategories(categories) {
    const pool = await poolPromise;
    let inserted = [];

    for (const category of categories) {
        const { categoryName, parentCategoryId = null } = category;
        const result = await pool.request()
            .input('categoryName', sql.NVarChar, categoryName)
            .input('parentCategoryId', sql.Int, parentCategoryId)
            .query(`
               INSERT INTO Category (CategoryName, ParentCategoryId)
               OUTPUT INSERTED.*
               VALUES (@categoryName, @parentCategoryId)
           `);
        inserted.push(result.recordset[0]);
    }

    return inserted;
}

async function updateCategory(id, category) {
    const { categoryName, parentCategoryId = null } = category;
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .input('categoryName', sql.NVarChar, categoryName)
        .input('parentCategoryId', sql.Int, parentCategoryId)
        .query(`
           UPDATE Category
           SET CategoryName = @categoryName, ParentCategoryId = @parentCategoryId
           WHERE CategoryId = @id
       `);
    return result.rowsAffected[0] > 0;
}

async function deleteCategory(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM Category WHERE CategoryId = @id');
    return result.rowsAffected[0] > 0;
}

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    createMultipleCategories,
    updateCategory,
    deleteCategory
};