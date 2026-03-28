const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/portfolio', require('./routes/portfolio'));
app.use('/api/market', require('./routes/market')); // Mocks and Alpaca
app.use('/api/blogs', require('./routes/blog'));
app.use('/api/faqs', require('./routes/faq'));
app.use('/api/alerts', require('./routes/alerts'));

app.get('/api/health', (req, res) => res.status(200).json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
  })
  .catch(err => console.error('MongoDB connection failed. Please ensure MongoDB is running locally on port 27017.', err.message));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
