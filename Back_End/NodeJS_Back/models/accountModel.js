const { poolPromise } = require('../db');
const sql = require('mssql');

async function getAllUsers() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM AppUser');
    return result.recordset;
}

async function getUserById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', id)
        .query('SELECT * FROM AppUser WHERE UserId = @id');
    return result.recordset[0];
}

async function createUser(user) {
    const { email, passwordHash, name, phone, role } = user;

    console.log('Create User Model', user);
    const pool = await poolPromise;
    try {
        const result = await pool.request()
            .input('Email', sql.NVarChar(255), email)
            .input('PasswordHash', sql.NVarChar(sql.MAX), passwordHash)
            .input('FullName', sql.NVarChar(255), name)
            .input('PhoneNumber', sql.NVarChar(50), phone)
            .input('Role', sql.NVarChar(50), role)
            .execute('CreateUser');

        return result.recordset[0];
    } catch (err) {
        console.error('SP Execution Error:', err);
        throw err;
    }
    // contains the inserted user

    //return result.recordset[0];
}

async function updateUser(id, user) {
    const { email, fullName, phoneNumber, role, password } = user;
    const pool = await poolPromise;

    // If password is provided, hash it
    let passwordHash = null;
    if (password) {
        passwordHash = await bcrypt.hash(password, saltRounds);
    }

    let query = `
           UPDATE AppUser
           SET Email = @email,
               FullName = @fullName,
               PhoneNumber = @phoneNumber,
               Role = @role`;

    if (passwordHash) {
        query += `, PasswordHash = @passwordHash`;
    }

    query += ` WHERE UserId = @id`;

    const request = pool.request()
        .input('id', sql.Int, id)
        .input('email', sql.NVarChar, email)
        .input('fullName', sql.NVarChar, fullName)
        .input('phoneNumber', sql.NVarChar, phoneNumber)
        .input('role', sql.NVarChar, role);

    if (passwordHash) {
        request.input('passwordHash', sql.NVarChar, passwordHash);
    }

    const result = await request.query(query);
    return result.rowsAffected[0] > 0;
}

async function getUserByEmail(email) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('email', sql.NVarChar, email)
        .query('SELECT * FROM AppUser WHERE Email = @email');

    return result.recordset[0]; // return user or undefined
}

async function deleteUser(id) {
    const pool = await poolPromise;
    const result = await pool.request()
        .input('id', sql.Int, id)
        .query('DELETE FROM AppUser WHERE UserId = @id');
    return result.rowsAffected[0] > 0;
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    getUserByEmail
};