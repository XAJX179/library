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

  find(uid) {
    const index = this.#books.findIndex((book) => book.uuid == uid)
    return this.#books[index]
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

class Display {
  #displayContainer = document.querySelector('ul.display');
  #newDialog = document.querySelector('#new-book-dialog')
  #lib;

  constructor(lib) {
    this.#lib = lib;
    this.draw()
    this.setEvents()
  }

  draw() {
    this.#lib.books.forEach((book) => this.listBook(book))
  }

  listBook(book) {
    let listItem = document.createElement('li')
    let titleHeading = document.createElement('h2')

    titleHeading.textContent = book.title
    listItem.append(titleHeading)

    let pTag = document.createElement('p')
    pTag.textContent = book.author
    listItem.append(pTag)

    pTag = document.createElement('p')
    pTag.textContent = book.noOfPages
    listItem.append(pTag)

    pTag = document.createElement('p')
    pTag.textContent = 'read: ' + book.read
    listItem.append(pTag)

    listItem.dataset.uid = book.uuid

    let delButton = document.createElement('button')
    delButton.textContent = "Delete"
    delButton.className = "deleteButton"

    listItem.append(delButton)

    let readButton = document.createElement('button')
    if (book.read) {
      readButton.textContent = "Not Read"
    } else {
      readButton.textContent = "Read"
    }
    readButton.className = "readButton"

    listItem.append(readButton)

    this.#displayContainer.append(listItem)
  }

  refresh() {
    this.#displayContainer.replaceChildren()
    this.draw()
  }

  setEvents() {
    this.setNewBookEvent()
    this.setDeleteAndReadEvent()
  }

  setNewBookEvent() {
    this.#newDialog.addEventListener('submit', (e) => {
      e.preventDefault()

      let title = e.target.elements.title.value
      let author = e.target.elements.author.value
      let noOfPages = e.target.elements.pages.value
      let read = e.target.elements.read.checked

      let book = new Book(title, author, noOfPages, read)
      this.#lib.addBook(book)
      this.refresh()

      this.#newDialog.close()
    })
  }

  setDeleteAndReadEvent() {
    this.#displayContainer.addEventListener('click', (e) => {
      e.preventDefault()
      if (e.target.className == 'deleteButton') {
        let uid = e.target.parentElement.dataset.uid
        this.#lib.removeBook(uid)
      }

      if (e.target.className == 'readButton') {
        let uid = e.target.parentElement.dataset.uid
        let book = this.#lib.find(uid)
        book.toggleReadStatus()
      }
      this.refresh()
    })
  }
}

book1 = new Book('TheHobbit', 'J.R.R Tolkien', '295', false)
book2 = new Book('TheHobbit2', 'J.R.R Tolkien', '300', false)

lib = new Library
lib.addBook(book1)
lib.addBook(book2)

new Display(lib)
