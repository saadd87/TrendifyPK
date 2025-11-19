const accountModel = require('../models/accountModel');
const bcrypt = require('bcrypt');
const saltRounds = 10;
const cryptoHelper = require('../utility/cryptoHelper');

exports.getUsers = async (req, res) => {
    try {
        const users = await accountModel.getAllUsers();
        res.json(users);
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.getUserById = async (req, res) => {
    try {
        const user = await accountModel.getUserById(req.params.id);
        user ? res.json(user) : res.status(404).send('User not found');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.createUser = async (req, res) => {
    try {
        if (!req.body) return res.status(400).json({ message: 'Missing request body' });

        const { email, password, confirmPassword, name, phone, role } = req.body;

        if (!email || !password || !confirmPassword || !name || !role) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({ message: 'Password and Confirm Password do not match' });
        }

        // const passwordHash = await bcrypt.hash(password, saltRounds);
        const passwordHash = cryptoHelper.encrypt(password);
        const user = await accountModel.createUser({
            email,
            passwordHash,
            name,
            phone,
            role
        });

        res.status(201).json(user);
    } catch (err) {
        res.status(500).send(err.message);
    }
};


exports.updateUser = async (req, res) => {
    try {
        const success = await accountModel.updateUser(req.params.id, req.body.name);
        success ? res.sendStatus(200) : res.status(404).send('User not found');
    } catch (err) {
        res.status(500).send(err.message);
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const success = await accountModel.deleteUser(req.params.id);
        success ? res.sendStatus(204) : res.status(404).send('User not found');
    } catch (err) {
        res.status(500).send(err.message);
    }
};


const jwt = require('jsonwebtoken');
const SECRET_KEY = process.env.JWT_SECRET || 'YourSecretKey'; // Use environment variable in production

// exports.loginUser = async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         if (!email || !password)
//             return res.status(400).json({ message: 'Email and password are required' });

//         const user = await accountModel.getUserByEmail(email);

//         if (!user)
//             return res.status(401).json({ message: 'Invalid email or password' });

//         const isMatch = await bcrypt.compare(password, user.PasswordHash);

//         if (!isMatch)
//             return res.status(401).json({ message: 'Invalid email or password' });

//         const token = jwt.sign(
//             { userId: user.UserId, role: user.Role, email: user.Email },
//             SECRET_KEY,
//             { expiresIn: '1h' }
//         );

//         res.status(200).json({ message: 'Login successful', token });
//     } catch (err) {
//         res.status(500).send(err.message);
//     }
// };


exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ message: 'Email and password are required' });

        const user = await accountModel.getUserByEmail(email);

        if (!user)
            return res.status(401).json({ message: 'Invalid email or ' });

        //const isMatch = await bcrypt.compare(password, user.PasswordHash);

        let decryptedPassword;
        try {
            decryptedPassword = cryptoHelper.decrypt(user.PasswordHash);
        } catch (err) {
            return res.status(401).json({ message: 'Unable to verify password. Stored password might be corrupt.' });
        }
        const isMatch = password === decryptedPassword;
        if (!isMatch)
            return res.status(401).json({ message: 'Invalid email or password' });

        // ✅ Success: return user data (excluding password)
        res.status(200).json({
            message: 'Login successful',
            user: {
                userId: user.UserId,
                name: user.Name,
                email: user.Email,
                role: user.Role
            }
        });
    } catch (err) {
        res.status(500).send(err.message);
    }
};
