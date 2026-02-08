function calculateProgress() {
    // 1. Get the values from the inputs
    const total = parseFloat(document.getElementById('totalPages').value);
    const read = parseFloat(document.getElementById('pagesRead').value);
    const speed = parseFloat(document.getElementById('readingSpeed').value);

    // 2. Simple Validation [cite: 67]
    if (!total || !read || !speed || read > total) {
        alert("Please enter valid numbers. Pages read cannot exceed total pages.");
        return;
    }

    // 3. Calculations 
    const percentage = (read / total) * 100;
    const pagesLeft = total - read;
    const daysToFinish = Math.ceil(pagesLeft / speed);

    // 4. Update the Screen [cite: 43, 65]
    document.getElementById('results').style.display = "block";
    document.getElementById('percentText').innerText = `You are ${percentage.toFixed(1)}% complete!`;
    document.getElementById('progressBarFill').style.width = percentage + "%";
    document.getElementById('finishTime').innerText = `Estimated time to finish: ${daysToFinish} days.`;

    // 5. Save to LocalStorage 
    const progressData = { total, read, speed, percentage };
    localStorage.setItem('savedProgress', JSON.stringify(progressData));
}

// Optional: Load saved data when page opens [cite: 69]
window.onload = function() {
    const saved = localStorage.getItem('savedProgress');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('totalPages').value = data.total;
        document.getElementById('pagesRead').value = data.read;
        document.getElementById('readingSpeed').value = data.speed;
        calculateProgress(); // Run calculation automatically
    }
};

