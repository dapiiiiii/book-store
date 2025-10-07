import express from 'express';
import Book from '../models/bookModel.js'; // no {} unless you exported like `export const Book = ...`

const router = express.Router();

// Test route
router.get('/', (req, res) => {
  console.log(req);
  return res.status(200).send('Hello World');
});

// Route for saving a new book
router.post('/', async (req, res) => {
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
router.get('/all', async (req, res) => {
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
router.get('/:id', async (req, res) => {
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
router.put('/:id', async (req, res) => {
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
router.delete('/:id', async (req, res) => {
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

export default router;
