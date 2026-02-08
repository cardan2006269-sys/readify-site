// 1. Sound Logic
const audio = document.getElementById('libraryAudio');

function controlSound() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

// 2. The Updated Loader
window.onload = function() {
    const listContainer = document.getElementById('displayList');
    const savedBooks = JSON.parse(localStorage.getItem('readingList')) || [];

    if (savedBooks.length === 0) {
        listContainer.innerHTML = "<li>Your list is empty. Go to the Recommender!</li>";
    } else {
        listContainer.innerHTML = ""; // Clear the empty message
        
        savedBooks.forEach(book => {
            // Create the list item container
            let li = document.createElement('li');
            li.className = "flow-item";

            // Create the Image Element
            let img = document.createElement('img');
            // If 'book' is an object {title, image}, it uses the image. 
            // If it's just a string, it uses your logo as a backup.
            img.src = book.image || 'IMG/logo.png'; 
            img.className = "book-pop";
            img.alt = "Book Cover";
            
            // Create the Text Element
            let span = document.createElement('span');
            span.textContent = book.title || book; 

            // Put it all together
            li.appendChild(img);
            li.appendChild(span);
            listContainer.appendChild(li);
        });
    }
};
