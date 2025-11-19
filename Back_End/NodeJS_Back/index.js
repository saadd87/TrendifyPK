const express = require('express');
require('dotenv').config();
const cors = require('cors');
const path = require('path');

const accountController = require('./controllers/accountController');
const sellerRoutes = require('./routes/Routes');


const app = express();

// ✅ CORS - Allow frontend (React at port 5173) to access backend (Node at 5000)
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parser middleware
app.use(express.json());

// Routes
app.get('/api/users', accountController.getUsers);
app.get('/api/users/:id', accountController.getUserById);
app.post('/api/users/register', accountController.createUser);
app.put('/api/users/:id', accountController.updateUser);
app.delete('/api/users/:id', accountController.deleteUser);
app.post('/api/auth/signin', accountController.loginUser);

// Other routes
app.use('/api', sellerRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});


