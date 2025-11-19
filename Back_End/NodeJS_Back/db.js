const sql = require('mssql');

const config = {
    server: 'DESKTOP-K0922NE', 
    database: 'ShoppingCart',
    user: 'testuser', // SQL login
    password: 'StrongPassword@123', // Replace with actual sa password
    options: {
        encrypt: false,                 // Needed for local/dev
        trustServerCertificate: true   // Accept self-signed certs
    }
};

const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('✅ Connected to SQL Server using SQL Authentication');
        return pool;
    })
    .catch(err => {
        console.error('❌ Connection Failed:', err);
    });

module.exports = { sql, poolPromise };
