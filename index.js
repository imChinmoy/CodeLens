import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
import { connectDB } from './src/config/db.js';

const PORT = process.env.PORT || 3000;
app.use(express.json());

app.listen(PORT, async () => {
  console.log(`App is running on port ${PORT}`);
  await connectDB();
});
