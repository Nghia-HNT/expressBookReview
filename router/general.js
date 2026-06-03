const express = require('express');
const axios = require('axios');
const public_users = express.Router();
const books = require('../booksdb.js');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async callback / Promise style
function getBooks() {
  return new Promise((resolve, reject) => {
    axios.get(`${BASE_URL}/`).then(response => resolve(response.data)).catch(error => reject(error));
  });
}

// Task 11: Search by ISBN using async/await
async function getBookByISBN(isbn) {
  try {
    const response = await axios.get(`${BASE_URL}/isbn/${encodeURIComponent(isbn)}`);
    return response.data;
  } catch (error) {
    return { error: error.response ? error.response.data : error.message };
  }
}

// Task 12: Search by author using async/await
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
    return response.data;
  } catch (error) {
    return { error: error.response ? error.response.data : error.message };
  }
}

// Task 13: Search by title using async/await
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
    return response.data;
  } catch (error) {
    return { error: error.response ? error.response.data : error.message };
  }
}

public_users.get('/', function (req, res) {
  return res.status(200).json(books);
});

public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) return res.status(200).json(book);
  return res.status(404).json({ message: 'Book not found' });
});

public_users.get('/author/:author', function (req, res) {
  const author = req.params.author.toLowerCase();
  const result = Object.fromEntries(
    Object.entries(books).filter(([isbn, book]) => book.author.toLowerCase() === author)
  );
  if (Object.keys(result).length > 0) return res.status(200).json(result);
  return res.status(404).json({ message: 'No books found by this author' });
});

public_users.get('/title/:title', function (req, res) {
  const title = req.params.title.toLowerCase();
  const result = Object.fromEntries(
    Object.entries(books).filter(([isbn, book]) => book.title.toLowerCase() === title)
  );
  if (Object.keys(result).length > 0) return res.status(200).json(result);
  return res.status(404).json({ message: 'No books found with this title' });
});

public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (!book) return res.status(404).json({ message: 'Book not found' });
  return res.status(200).json(book.reviews);
});

module.exports.general = public_users;
module.exports.getBooks = getBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
