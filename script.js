let books = [
    {
        title: "Potop",
        author: "Henryk Sienkiewicz",
        numberOfPages: 250
    }
];

function displayBooks() {
    const bookList = document.getElementById("bookList");
    bookList.innerHTML = "";

    books.forEach((book, index) => {
        bookList.innerHTML += `
            <div class="col-md-4">
                <div class="card shadow-sm mt-3">
                    <div class="card-body">
                        <h5 class="card-title">${book.title}</h5>
                        <p class="card-text">
                            <strong>Autor:</strong> ${book.author}<br>
                            <strong>Liczba stron:</strong> ${book.numberOfPages}
                        </p>
                        <span class="badge bg-primary">#${index + 1}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;

    if (title && author && pages) {
        books.push({
            title: title,
            author: author,
            numberOfPages: parseInt(pages)
        });

        displayBooks();

        document.getElementById("title").value = "";
        document.getElementById("author").value = "";
        document.getElementById("pages").value = "";
    } else {
        alert("Wypełnij wszystkie pola!");
    }
}

function removeFirst() {
    if (books.length > 0) {
        books.shift();
        displayBooks();
    }
}

function removeLast() {
    if (books.length > 0) {
        books.pop();
        displayBooks();
    }
}

displayBooks();