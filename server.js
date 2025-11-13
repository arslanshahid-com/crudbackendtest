const express = require('express');
const app = express();
const port = 3000;  


let books = [
  { id: 1, title: '1984', author: 'George Orwell' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  { id: 3, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' }
];

app.use(express.json());

app.get('/books', (req, res) => {
  res.json(books);

});


app.get("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  const book = books.find(b => b.id === bookId);
    if (book) {
        res.json(book);
    } else {
        res.status(404).send('Book not found');
   } })

app.post('/books', (req, res) => {
  const {title,author} = req.body;

    const newBook = {
    id: books.length + 1,
    title,
    author
  };
  books.push(newBook);
  res.status(201).json(newBook);
  res.send('Book added successfully');
});




app.delete('/books/:id', (req, res) => {


  const bookId = parseInt(req.params.id);

  books = books.filter(b => b.id !== bookId);

  res.send('Book deleted successfully');
});


app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);

  const { title, author } = req.body;
  
    const book = books.find(b => b.id === bookId);
    if (book) {
        book.title = title;
        book.author = author;
        res.json(book);
    } else {
        res.status(404).send('Book not found');
    }})



app.listen(port, () => {
  console.log(`Server is running on its own http://localhost:${port}`);
});





