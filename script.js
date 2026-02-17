/* ==========================================================
   1. THEME TOGGLE (Persistent)
   ========================================================== */
const toggleBtn = document.getElementById('theme-toggle');

const enableDarkMode = () => {
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
};

const disableDarkMode = () => {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
};

if (localStorage.getItem('theme') === 'dark') enableDarkMode();

toggleBtn.addEventListener('click', () => {
    document.body.classList.contains('dark-mode') ? disableDarkMode() : enableDarkMode();
});

/* ==========================================================
   2. MOBILE NAVIGATION
   ========================================================== */
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.nav-links');

if (menu) {
    menu.addEventListener('click', () => {
        menuLinks.classList.toggle('active');
        menu.classList.toggle('is-active');
    });
}

/* ==========================================================
   3. GALLERY LOGIC (Lightbox & Cart)
   ========================================================== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const cartCountElement = document.getElementById('cart-count');

// Update cart count bubble on load
let cart = JSON.parse(localStorage.getItem('myCart')) || [];
if (cartCountElement) cartCountElement.innerText = cart.length;

document.addEventListener('click', (e) => {
    // VIEW BUTTON: Open Lightbox
    if (e.target.classList.contains('view-btn')) {
        const imgPath = e.target.closest('.overlay-container').querySelector('img').src;
        lightbox.classList.add('active');
        lightboxImg.src = imgPath;
    }

    // BUY BUTTON: Add to LocalStorage & Redirect
    if (e.target.classList.contains('buy-btn')) {
        const item = {
            name: e.target.getAttribute('data-name'),
            price: e.target.getAttribute('data-price'),
            img: e.target.getAttribute('data-img')
        };

        cart.push(item);
        localStorage.setItem('myCart', JSON.stringify(cart));
        window.location.href = "cart.html";
    }

    // CLOSE LIGHTBOX
    if (lightbox && (e.target.classList.contains('close-lightbox') || e.target === lightbox)) {
        lightbox.classList.remove('active');
    }
});

/* ==========================================================
   4. SHOPPING CART PAGE LOGIC
   ========================================================== */
function displayCart() {
    const cartList = document.getElementById('cart-list');
    if (!cartList) return;

    const savedCart = JSON.parse(localStorage.getItem('myCart')) || [];

    if (savedCart.length === 0) {
        cartList.innerHTML = "<h3>Your cart is empty.</h3>";
        return;
    }

    cartList.innerHTML = savedCart.map(item => `
        <div class="cart-row" style="display:flex; align-items:center; gap:20px; border-bottom:1px solid #ddd; padding:15px 0;">
            <img src="${item.img}" width="80" style="border-radius:4px;">
            <div>
                <h4 style="margin:0;">${item.name}</h4>
                <p style="margin:5px 0 0 0; color:#888;">$${item.price}</p>
            </div>
        </div>
    `).join('');
}

function clearCart() {
    localStorage.removeItem('myCart');
    location.reload();
}

/* ==========================================================
   5. CONTACT FORM
   ========================================================== */
const form = document.getElementById('contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent.");
        form.reset();
    });
}
