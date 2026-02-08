// Function to get the data from your JSON file
async function fetchBooks() {
    try {
        const response = await fetch('Json/books.json'); // This looks for your file
        const data = await response.json();        // This converts it to JS
        return data;
    } catch (error) {
        console.error("JSON Error:", error);
    }
}

// Example: Using the data to show books on the page
fetchBooks().then(books => {
    console.log(books); 
    // Here you would call your function to display cards: displayBooks(books);
});

const bookGrid = document.getElementById('bookGrid');

function displayBooks(bookList) {
    bookGrid.innerHTML = ""; // Clear current books
    bookList.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
        `;
        // Open modal on click [cite: 33, 68]
        card.onclick = () => openModal(book);
        bookGrid.appendChild(card);
    });
}

function openModal(book) {
    const modal = document.getElementById('bookModal');
    const modalBody = document.getElementById('modalBody');
    
    // Add synopsis and ratings table inside modal [cite: 34, 36]
    modalBody.innerHTML = `
        <h2>${book.title}</h2>
        <p><strong>Synopsis:</strong> ${book.synopsis}</p>
        <table>
            <tr><th>Rating</th></tr>
            <tr><td>${book.rating}</td></tr>
        </table>
    `;
    modal.style.display = "block";
}

// 1. Create a global variable to hold the data so all functions can see it
let allBooks = []; 

// 2. This function handles the "Fetch" from your JSON file
async function loadInventory() {
    try {
        // IMPORTANT: Ensure your folder name is 'Json' with a capital 'J' if that's how it's named!
        const response = await fetch('Json/books.json'); 
        
        if (!response.ok) {
            throw new Error("Could not find the JSON file");
        }

        allBooks = await response.json(); 
        displayBooks(allBooks); // Show the full list when page first loads
    } catch (error) {
        console.error("JSON Error:", error);
        // Hint: If you see this error, check your folder path!
    }
}

// 3. Your Filter Function (Updated to use allBooks)
function filterBooks() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedGenre = document.getElementById('genreFilter').value;

    const filtered = allBooks.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) || 
                              book.author.toLowerCase().includes(searchTerm);
        
        const matchesGenre = selectedGenre === "all" || book.genre === selectedGenre;
        
        return matchesSearch && matchesGenre;
    });

    displayBooks(filtered); 
}

// 4. Kick off the process
loadInventory();


// Attach the function to the search and filter inputs
document.getElementById('searchInput').addEventListener('input', filterBooks);
document.getElementById('genreFilter').addEventListener('change', filterBooks);

