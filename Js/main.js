// A list of authors (This is a JavaScript Object) [cite: 37]
const authors = [
    {
        name: "Rebecca Yarros",
        bio: "Bestselling fantasy romance author behind the viral Fourth Wing series.",
        image: "IMG/Rebecca.jpg" // Make sure this folder name matches exactly!
    },
    {
        name: "Jane Austen",
        bio: "Famous for 'Pride and Prejudice', she defined the romance genre.",
        image: "IMG/jane.jpg"
    },
    {
        name: "J.R.R. Tolkien",
        bio: "The father of modern fantasy, best known for 'The Lord of the Rings'.",
        image: "IMG/tolkien.jpg"
    },
    {
        name: "Agatha Christie",
        bio: "The queen of mystery and the creator of Hercule Poirot.",
        image: "IMG/agatha.jpg"
    }
];

// Logic to change author daily 
function displayAuthor() {
    const today = new Date();
    const dayOfMonth = today.getDate(); // This gives us a number between 1 and 31
    
    // We use the % (remainder) math to pick an author from our list
    const index = dayOfMonth % authors.length;
    const selectedAuthor = authors[index];

    // Putting the data onto the screen [cite: 65]
    document.getElementById('author-name').innerText = selectedAuthor.name;
    document.getElementById('author-bio').innerText = selectedAuthor.bio;
    document.getElementById('author-img').src = selectedAuthor.image;
}

// Run this function as soon as the page loads
window.onload = displayAuthor;

// 1. List of book quotes
const quotes = [
    "A room without books is like a body without a soul.",
    "Reading is a conversation. All books talk. But a good book listens as well.",
    "I have lived a thousand lives and I've loved a thousand loves.",
    "Books are a uniquely portable magic.",
    "The more that you read, the more things you will know."
];

let quoteIndex = 0;

function rotateQuotes() {
    const quoteElement = document.getElementById('hero-quote');
    
    // Add a simple fade-out effect by changing opacity
    quoteElement.style.opacity = 0;

    // Wait a split second, then change the text and fade back in
    setTimeout(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        quoteElement.innerText = `"${quotes[quoteIndex]}"`;
        quoteElement.style.opacity = 1;
    }, 500); // 500ms is 0.5 seconds
}

// 2. Start the rotation every 5 seconds (5000 milliseconds)
setInterval(rotateQuotes, 5000);

// 1. Add a list of images (make sure these are in your IMG folder!)
const heroImages = [
    "IMG/img4.jpg",
    "IMG/img7.jpg",
    "IMG/img6.jpg",
    "IMG/img8.jpg",
    "IMG/fourth.jpg"
];


let currentIndex = 0;

function rotateHero() {
    const quoteElement = document.getElementById('hero-quote');
    const imageElement = document.querySelector('.hero-image img'); // This finds your hero image

    // Fade out both
    quoteElement.style.opacity = 0;
    imageElement.style.opacity = 0;

    setTimeout(() => {
        // Move to the next index
        currentIndex = (currentIndex + 1) % quotes.length;

        // Change the text and the image source
        quoteElement.innerText = `"${quotes[currentIndex]}"`;
        imageElement.src = heroImages[currentIndex];

        // Fade back in
        quoteElement.style.opacity = 1;
        imageElement.style.opacity = 1;
    }, 500);
}

// Change every 5 seconds
setInterval(rotateHero, 5000);


