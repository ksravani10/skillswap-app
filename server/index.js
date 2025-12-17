const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db.js')
const authRoutes = require('./routes/authRoutes.js')
const serviceRoutes = require('./routes/serviceRoutes');
const transactionRoutes = require('./routes/transactionRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

// Middleware
app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  console.log("👉 Incoming Request Method:", req.method);
  console.log("👉 Incoming Request Body:", req.body);
  next();
});

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/services', serviceRoutes);
app.use('/api/transactions', transactionRoutes);

app.get('/', (req , res) => {
    res.send('SkillSwap Backend is Running!')
})
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})