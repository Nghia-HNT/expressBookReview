const express = require('express');
const session = require('express-session');
const customerRoutes = require('./router/auth_users.js').authenticated;
const generalRoutes = require('./router/general.js').general;

let books = require("./booksdb.js");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(session({ secret: 'fingerprint_customer', resave: true, saveUninitialized: true }));

app.use('/', generalRoutes);
app.use('/customer', customerRoutes);

const users = {};

app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (username && password) {
    if (users[username]) {
      return res.status(200).json({ message: "User already exists" });
    }

    users[username] = password;
    return res.status(200).json({ message: "User successfully registered" });
  }

  return res.status(400).json({ message: "Unable to register user" });
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  if (users[username] && users[username] === password) {
    return res.status(200).json({ message: "User successfully logged in" });
  }

  return res.status(401).json({ message: "Invalid username or password" });
});

app.put("/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const { username, review } = req.body;

  if (!username || !review) {
    return res.status(400).json({ message: "Username and review are required" });
  }

  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  books[isbn].reviews[username] = review;

  return res.status(200).json({
    message: "Review added/modified successfully",
    reviews: books[isbn].reviews
  });
});

app.delete("/review/:isbn/:username", (req, res) => {
  const { isbn, username } = req.params;

  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (books[isbn].reviews[username]) {
    delete books[isbn].reviews[username];
    return res.status(200).json({ message: "Review deleted successfully" });
  }

  return res.status(404).json({ message: "Review not found" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
