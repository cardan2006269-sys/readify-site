document.getElementById('feedbackForm').addEventListener('submit', function(event) {
    // Stop the page from refreshing
    event.preventDefault();

    // 1. Get Values
    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const msg = document.getElementById('message').value.trim();

    // 2. Reset Errors
    document.getElementById('nameError').innerText = "";
    document.getElementById('emailError').innerText = "";
    document.getElementById('messageError').innerText = "";

    let isValid = true;

    // 3. Validation Rules
    if (name.length < 3) {
        document.getElementById('nameError').innerText = "Name must be at least 3 characters.";
        isValid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById('emailError').innerText = "Please enter a valid email address.";
        isValid = false;
    }

    if (msg.length < 10) {
        document.getElementById('messageError').innerText = "Message must be at least 10 characters.";
        isValid = false;
    }

    // 4. If everything is correct
    if (isValid) {
        const feedbackData = { name, email, msg, date: new Date().toLocaleDateString() };
        
        // Save to localStorage
        let allFeedback = JSON.parse(localStorage.getItem('userFeedback')) || [];
        allFeedback.push(feedbackData);
        localStorage.setItem('userFeedback', JSON.stringify(allFeedback));

        // Show Success
        document.getElementById('feedbackForm').style.display = "none";
        document.getElementById('successBox').style.display = "block";
    }
});

