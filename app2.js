class Library {
  #books = [];

  constructor() {
  }

  get books() {
    return this.#books
  }

  addBook(book) {
    this.books.push(book)
  }

  removeBook(uid) {
    const index = this.#books.findIndex((book) => book.uuid == uid)
    this.#books.splice(index, 1)
  }
}

class Book {
  uuid;
  title;
  author;
  noOfPages;
  read;

  constructor(title, author, noOfPages, read) {
    this.uuid = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.noOfPages = noOfPages;
    this.read = read;
  }

  toggleReadStatus() {
    if (this.read) {
      this.read = false
    }
    else {
      this.read = true
    }
  }
}

book1 = new Book('TheHobbit', 'J.R.R Tolkien', '295', false)
book2 = new Book('TheHobbit2', 'J.R.R Tolkien', '300', false)

lib = new Library
lib.addBook(book1)
lib.addBook(book2)

console.log(lib)
console.log(lib.books)

book1.toggleReadStatus()

console.log(lib.books)

lib.removeBook(book2.uuid)

console.log(lib.books)
