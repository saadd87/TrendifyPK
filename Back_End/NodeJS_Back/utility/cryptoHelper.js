// utils/cryptoHelper.js
const crypto = require('crypto');

// Use environment variables in production
const ENCRYPTION_KEY = Buffer.from('12345678901234567890123456789012', 'utf8'); // 32-byte key
const IV = Buffer.from('1234567890123456', 'utf8');
const ALGORITHM = 'aes-256-cbc';

exports.encrypt = (text) => {
    const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, IV);
    const encrypted = Buffer.concat([
        cipher.update(text, 'utf8'),
        cipher.final()
    ]);
    return encrypted.toString('base64');
};

exports.decrypt = (base64CipherText) => {
    const encryptedBuffer = Buffer.from(base64CipherText, 'base64');
    const decipher = crypto.createDecipheriv(ALGORITHM, ENCRYPTION_KEY, IV);
    const decrypted = Buffer.concat([
        decipher.update(encryptedBuffer),
        decipher.final()
    ]);
    return decrypted.toString('utf8');
};
