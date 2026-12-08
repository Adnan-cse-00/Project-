import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import connectDB from './config/db.js';
import bookRoutes from './routes/bookRoutes.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api/books', bookRoutes);
app.use('/api/auth', authRoutes);


app.get('/', (req,res) => res.send('BookStore API is running'));

app.listen(PORT, () => {
    console.log(`server running on the http://localhost: ${PORT}`);
});

