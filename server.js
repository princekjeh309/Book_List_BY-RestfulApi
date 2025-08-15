// Import express
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// 4. Create an array to store book objects
let books = [
    { id: 1, title: "Walt Whitman", author: "John Donne" },
    { id: 2, title: "1984", author: "John Donne" }
];

// 5. GET /books - return all books
app.get("/books", (req, res) => {
    res.json(books);
});

// 6. POST /books - add a new book
app.post("/books", (req, res) => {
    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({ message: "Title and Author are required" });
    }

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);
});

// 7. PUT /books/id -update a book by ID
app.put("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    const { title, author } = req.body;
    if (title) book.title = title;
    if (author) book.author = author;

    res.json(book);
});

// 8. DELETE /books/:id → remove a book
app.delete("/books/:id", (req, res) => {
    const bookId = parseInt(req.params.id);
    const index = books.findIndex(b => b.id === bookId);

    if (index === -1) {
        return res.status(404).json({ message: "Book not found" });
    }

    const deletedBook = books.splice(index, 1);
    res.json(deletedBook[0]);
});

// 3. Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
