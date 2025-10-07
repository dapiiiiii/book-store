import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'; // ✅ import cors
import { port, mongoDBURL } from './config.js';
import Book from './models/bookModel.js';

const app = express();

// CORS policy

app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type']
  })
);

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  console.log(req);
  return res.status(200).send('Hello World');
});

// Route for saving a new book
app.post('/books', async (req, res) => {
  try {
    if (!req.body.title || !req.body.author || !req.body.publishYear) {
      return res.status(400).send({ message: 'All fields are required' });
    }

    const newBook = new Book({
      title: req.body.title,
      author: req.body.author,
      publishYear: req.body.publishYear,
    });

    const savedBook = await newBook.save();
    res.status(201).send(savedBook);
  } catch (error) {
    console.log(error.message);
    res.status(500).send('Server Error');
  }
});

// Route for getting all books
app.get('/books', async (req, res) => {
  try {
    const books = await Book.find({});
    res.status(200).json({
      count: books.length,
      data: books
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).send('Server Error');
  }
});

// Get book by ID
app.get('/books/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).send({ message: 'Book not found' });
    }
    res.status(200).json(book);
  } catch (error) {
    console.log(error.message);
    res.status(500).send('Server Error');
  }
});

// Update book by ID
app.put('/books/:id', async (req, res) => {
  try {
    if (!req.body.title || !req.body.author || !req.body.publishYear) {
      return res.status(400).send({ message: 'All fields are required' });
    }

    const { id } = req.params;
    const result = await Book.findByIdAndUpdate(id, req.body, { new: true });
    if (!result) {
      return res.status(404).send({ message: 'Book not found' });
    }
    res.status(200).send({ message: 'Book updated successfully', data: result });
  } catch (error) {
    console.log(error.message);
    res.status(500).send('Server Error');
  }
});

// Delete book by ID
app.delete('/books/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Book.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).send({ message: 'Book not found' });
    }
    res.status(200).send({ message: 'Book deleted successfully' });
  } catch (error) {
    console.log(error.message);
    res.status(500).send('Server Error');
  }
});

// Connect to MongoDB and start server
mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(port, () => console.log(`✅ Server running on port ${port}`));
  })
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));
