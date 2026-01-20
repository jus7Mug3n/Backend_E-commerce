// Script run after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation Toggle ---
    const bar = document.getElementById('bar');
    const close = document.getElementById('close');
    const nav = document.getElementById('navbar');

    if (bar) {
        bar.addEventListener('click', () => {
            nav.classList.add('active');
        });
    }

    if (close) {
        close.addEventListener('click', (e) => {
            e.preventDefault();
            nav.classList.remove('active');
        });
    }

    // --- Cart Icon Functionality (Simulation) ---
    const cartButtons = document.querySelectorAll('.add-cart-btn');
    const cartCounts = document.querySelectorAll('.cart-count');
    let count = 0;

    cartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent anchor link jump
            
            // Simple animation feedback
            const icon = button.querySelector('i');
            icon.classList.remove('fa-cart-shopping');
            icon.classList.add('fa-check');
            button.style.backgroundColor = '#d1e8f2';

            // Increment cart count
            count++;
            cartCounts.forEach(cartCount => {
                cartCount.textContent = count;
                 // Optional: Add a pop animation to the cart bubble
                 cartCount.style.transform = 'scale(1.2)';
                 setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);
            });


            // Revert button state after a delay
            setTimeout(() => {
                icon.classList.add('fa-cart-shopping');
                icon.classList.remove('fa-check');
                button.style.backgroundColor = '#e8f6ea';
            }, 1500);
        });
    });

    // --- Smooth Scrolling for internal links (optional improvement) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if(this.getAttribute('href') !== '#') {
                 e.preventDefault();
                 document.querySelector(this.getAttribute('href')).scrollIntoView({
                     behavior: 'smooth'
                 });
            }
        });
    });
});