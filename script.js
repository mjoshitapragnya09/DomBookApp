// script.js

// Constant image URL for all books
const DEFAULT_IMAGE_URL =
  "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

// In-memory array to store books
let books = [];

// State for sort and filter
let currentSortOrder = null; // "asc" | "desc" | null
let currentFilterCategory = "All";

// DOM elements
const bookForm = document.getElementById("bookForm");
const booksContainer = document.getElementById("booksContainer");
const sortAscBtn = document.getElementById("sortAscBtn");
const sortDescBtn = document.getElementById("sortDescBtn");
const filterSelect = document.getElementById("filterCategory");

// Some elements only exist on admin.html
if (bookForm && booksContainer) {
  // Handle add book
  bookForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const titleInput = document.getElementById("title");
    const authorInput = document.getElementById("author");
    const categorySelect = document.getElementById("category");

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const category = categorySelect.value;

    if (!title || !author || !category) {
      alert("Please fill in all fields.");
      return;
    }

    const newBook = {
      id: Date.now(), // unique id for delete
      title: title,
      author: author,
      category: category,
      imageUrl: DEFAULT_IMAGE_URL,
    };

    books.push(newBook);

    // Clear form
    titleInput.value = "";
    authorInput.value = "";
    categorySelect.value = "";

    renderBooks();
  });

  // Sort A → Z
  if (sortAscBtn) {
    sortAscBtn.addEventListener("click", function () {
      currentSortOrder = "asc";
      renderBooks();
    });
  }

  // Sort Z → A
  if (sortDescBtn) {
    sortDescBtn.addEventListener("click", function () {
      currentSortOrder = "desc";
      renderBooks();
    });
  }

  // Filter by category
  if (filterSelect) {
    filterSelect.addEventListener("change", function (event) {
      currentFilterCategory = event.target.value;
      renderBooks();
    });
  }

  // Delete handler using event delegation
  booksContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-btn")) {
      const idToDelete = Number(event.target.getAttribute("data-id"));
      books = books.filter((book) => book.id !== idToDelete);
      renderBooks();
    }
  });

  // Initial render (empty state)
  renderBooks();
}

// Renders the books based on current sort/filter
function renderBooks() {
  if (!booksContainer) return;

  booksContainer.innerHTML = "";

  // Filter
  let filteredBooks = books.filter((book) => {
    if (currentFilterCategory === "All") return true;
    return book.category === currentFilterCategory;
  });

  // Sort
  if (currentSortOrder === "asc") {
    filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
  } else if (currentSortOrder === "desc") {
    filteredBooks.sort((a, b) => b.title.localeCompare(a.title));
  }

  // If no books
  if (filteredBooks.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "No books to display. Add some!";
    emptyMsg.style.color = "#6b7280";
    emptyMsg.style.fontSize = "0.9rem";
    booksContainer.appendChild(emptyMsg);
    return;
  }

  // Render each card
  filteredBooks.forEach((book) => {
    const card = document.createElement("div");
    card.className = "book-card";

    const img = document.createElement("img");
    img.src = book.imageUrl;
    img.alt = "Book cover";

    const titleEl = document.createElement("h3");
    titleEl.textContent = book.title;

    const authorEl = document.createElement("p");
    authorEl.textContent = `Author: ${book.author}`;

    const categoryEl = document.createElement("p");
    categoryEl.className = "book-meta";
    categoryEl.textContent = `Category: ${book.category}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn secondary-btn delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("data-id", book.id);

    card.appendChild(img);
    card.appendChild(titleEl);
    card.appendChild(authorEl);
    card.appendChild(categoryEl);
    card.appendChild(deleteBtn);

    booksContainer.appendChild(card);
  });
}
