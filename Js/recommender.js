const books = [
    { title: "Fourth Wing", author: "Rebecca Yarros", genre: "Fantasy", length: "long", image: "IMG/fourth.jpg" },
    { title: "Powerless", author: "Lauren Roberts", genre: "Fantasy", length: "long", image: "IMG/img3.jpg" },
    { title: "A Good Girl's Guide to Murder", author: "Holly Jackson", genre: "Fiction", length: "medium", image: "IMG/good.jpg" },
    { title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", length: "medium", image: "IMG/hobbit.jpg" }
];

function getRecommendation() {
    const selectedGenre = document.getElementById('genre-select').value;
    const selectedLength = document.getElementById('length-select').value;
    const resultDiv = document.getElementById('recommendation-result');

    const matches = books.filter(b => b.genre === selectedGenre && b.length === selectedLength);

    if (matches.length > 0) {
        const randomBook = matches[Math.floor(Math.random() * matches.length)];
        
        // FIX: Using backticks (`) for the onclick allows apostrophes in titles
        resultDiv.innerHTML = `
            <div class="fade-in">
                <img src="${randomBook.image}" alt="${randomBook.title}" style="width:150px;">
                <h3>${randomBook.title}</h3>
                <p>By ${randomBook.author}</p>
                <button onclick="saveToReadingList(\`${randomBook.title}\`, \`${randomBook.image}\`)">Add to Reading List</button>
            </div>
        `;
    } else {
        resultDiv.innerHTML = "<p>No books found for that criteria. Try a different length!</p>";
    }
}

// FIX: Updated to accept bookImage as a parameter
function saveToReadingList(bookTitle, bookImage) {
    let list = JSON.parse(localStorage.getItem('readingList')) || [];

    // Check if the book is already in the list by checking the title
    const exists = list.some(item => (item.title === bookTitle || item === bookTitle));

    if (!exists) {
        // SAVE AS AN OBJECT: This is what your flow.js needs!
        list.push({ 
            title: bookTitle, 
            image: bookImage 
        });
        
        localStorage.setItem('readingList', JSON.stringify(list));
        alert(bookTitle + " added to your list!");
    } else {
        alert("This book is already in your list.");
    }
}