const express = require('express');
const jwt = require('jsonwebtoken');
const books = require('../booksdb.js');

const authenticated = express.Router();
const users = [];

function isValid(username) {
  return users.some(user => user.username === username);
}

function authenticatedUser(username, password) {
  return users.some(user => user.username === username && user.password === password);
}

authenticated.post('/register', function (req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  if (isValid(username)) {
    return res.status(409).json({ message: 'User already exists' });
  }
  users.push({ username, password });
  return res.status(200).json({ message: 'User successfully registered. Now you can login' });
});

authenticated.post('/login', function (req, res) {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  if (!authenticatedUser(username, password)) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }
  const accessToken = jwt.sign({ data: username }, 'access', { expiresIn: 60 * 60 });
  req.session.authorization = { accessToken, username };
  return res.status(200).json({ message: 'User successfully logged in', token: accessToken });
});

authenticated.put('/auth/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const { username, review } = req.body;
  if (!books[isbn]) return res.status(404).json({ message: 'Book not found' });
  if (!username || !review) return res.status(400).json({ message: 'Username and review are required' });
  books[isbn].reviews[username] = review;
  return res.status(200).json({ message: 'Review successfully posted', reviews: books[isbn].reviews });
});

authenticated.delete('/auth/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  const { username } = req.body;
  if (!books[isbn]) return res.status(404).json({ message: 'Book not found' });
  if (!username) return res.status(400).json({ message: 'Username is required' });
  if (books[isbn].reviews[username]) {
    delete books[isbn].reviews[username];
    return res.status(200).json({ message: 'Review successfully deleted' });
  }
  return res.status(404).json({ message: 'Review not found' });
});

module.exports.authenticated = authenticated;
