function toggleMenu() {
    // We look for the class .nav-links because that's what's in your CSS
    const nav = document.querySelector('.nav-links');
    if (nav) {
        nav.classList.toggle('active');
        console.log("Menu toggled!");
    }
}