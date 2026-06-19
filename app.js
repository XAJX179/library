const myLibrary = [];

let display = document.querySelector('ul.display')

function Book(title, author, noOfPages, read) {
  this.uuid = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.noOfPages = noOfPages;
  this.read = read;
}

function addBookToLibrary(title, author, noOfPages, read) {
  let book = new Book(title, author, noOfPages, read);
  myLibrary.push(book);
}

function displayBooks() {

  myLibrary.forEach((element) => {
    let listItem = document.createElement('li')
    let titleHeading = document.createElement('h2')

    titleHeading.textContent = element.title
    listItem.append(titleHeading)

    let pTag = document.createElement('p')
    pTag.textContent = element.author
    listItem.append(pTag)

    pTag = document.createElement('p')
    pTag.textContent = element.noOfPages
    listItem.append(pTag)

    pTag = document.createElement('p')
    pTag.textContent = 'read: ' + element.read
    listItem.append(pTag)

    listItem.dataset.uid = element.uuid

    let delButton = document.createElement('button')
    delButton.textContent = "Delete"
    delButton.className = "deleteButton"

    listItem.append(delButton)

    let readButton = document.createElement('button')
    if (element.read) {
      readButton.textContent = "Not Read"
    } else {
      readButton.textContent = "Read"
    }
    readButton.className = "readButton"

    listItem.append(readButton)

    display.append(listItem)
  })
}

function refreshDisplay() {
  display.replaceChildren()
  displayBooks()
}

function removeBook(uid) {
  myLibrary.forEach((element, index) => {
    if (element.uuid == uid) {
      myLibrary.splice(index, 1)
    }
  })
}
function toggleRead(uid) {
  myLibrary.forEach((element, index) => {
    if (element.uuid == uid) {
      if (myLibrary[index].read) {
        myLibrary[index].read = false
      }
      else {
        myLibrary[index].read = true
      }
    }
  })
}

addBookToLibrary('TheHobbit', 'J.R.R Tolkien', '295', false)
addBookToLibrary('TheHobbit2', 'J.R.R Tolkien', '300', false)

displayBooks();

let dialog = document.querySelector('#new-book-dialog')
dialog.addEventListener('submit', (e) => {
  e.preventDefault()

  let title = e.target.elements.title.value
  let author = e.target.elements.author.value
  let noOfPages = e.target.elements.pages.value
  let read = e.target.elements.read.checked

  addBookToLibrary(title, author, noOfPages, read)
  refreshDisplay()

  dialog.close()
})

display.addEventListener('click', (e) => {
  e.preventDefault()
  if (e.target.className == 'deleteButton') {
    uid = e.target.parentElement.dataset.uid
    removeBook(uid)
  }

  if (e.target.className == 'readButton') {
    uid = e.target.parentElement.dataset.uid
    toggleRead(uid)
  }
  refreshDisplay()
})
