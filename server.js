const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./config/db');

const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ He don middlewares routes chya AADHI asavet:
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', studentRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});