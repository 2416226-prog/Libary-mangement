// Wait for the entire HTML document to load
document.addEventListener('DOMContentLoaded', () => {

    // Select all buttons with the class "cart-btn"
    const cartButtons = document.querySelectorAll('.cart-btn');

    // Loop through each button and add a click event listener
    cartButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('Book added to cart!');
        });
    });

});