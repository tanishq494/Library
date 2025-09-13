let Mylibrary = [
    new Book("Atomic Habits", "James clear", 306, true),
    new Book("Prisoners of Geography", "Tim Marshall", 304, true),
    new Book("Never Split the Difference", "Chris Voss", 288, false)
];

displayBooks();

const addBookBtn = document.getElementById('add-book-btn');
const formContainer = document.getElementById('form-container');
const bookForm = document.getElementById('book-form');

addBookBtn.addEventListener('click', () => {
    formContainer.style.display = 'block';
});

bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addBookToLibrary();
    formContainer.style.display = 'none';
    bookForm.reset();
});

function Book(name, author, pages, read){
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();

    this.info = function () {
        return{
            name: this.name,
            author: this.author,
            pages: this.pages,  
            read: this.read ? "already read" : "not read yet",
            id: this.id
        };
    }
}

function addBookToLibrary(){
    const name = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').checked;

    const newBook = new Book(name, author, pages, read); 
    Mylibrary.push(newBook);
    displayBooks();
    //console.log('Book added:', newBook.info());
    //console.log('Library:', Mylibrary);
}

function removeBook(bookId) {
    Mylibrary = Mylibrary.filter(book => book.id !== bookId);
    displayBooks();
}

function toggleReadStatus(bookId) {
    const book = Mylibrary.find(book => book.id === bookId);
    if (book){
        book.read = !book.read;
        displayBooks();
    }
}

function displayBooks(){
    const booklist = document.getElementById('book-list');
    booklist.innerHTML = '';
    Mylibrary.forEach((book, index) => {
        const bookDiv = document.createElement('div');
        bookDiv.classList.add('book');  
        bookDiv.innerHTML = `
            <h3>${book.name}</h3>
            <p>Author: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
            <p>Status: ${book.read ? "Already read" : "Not read yet"}</p>
            <button onclick="toggleReadStatus('${book.id}')" class="status-btn">Toggle Read Status</button>
            <button onclick="removeBook('${book.id}')" class="remove-btn">Remove Book</button>
        `;
        booklist.appendChild(bookDiv);
    });
}