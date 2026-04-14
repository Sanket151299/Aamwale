class AppHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <header class="main-header">
                <div class="container header-container">
                    <a href="index.html" class="logo">
                        <span class="logo-text">Aamwale<span class="dot">.</span></span>
                    </a>
                    
                    <button class="mobile-menu-btn" aria-label="Toggle menu">
                        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                    </button>

                    <nav class="main-nav">
                        <ul class="nav-links">
                            <li><a href="index.html">Home</a></li>
                            <li><a href="shop.html">Shop Mangoes</a></li>
                            <li><a href="index.html#about">About Us</a></li>
                            <li><a href="contact.html">Contact</a></li>
                        </ul>
                    </nav>

                    <div class="header-actions">
                        <a href="cart.html" class="cart-btn" aria-label="View Cart">
                            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                            <span class="cart-count">0</span>
                        </a>
                        <a href="shop.html" class="btn btn-primary d-none-mobile">Order Now</a>
                    </div>
                </div>
            </header>
        `;

        // Mobile menu toggle logic
        const menuBtn = this.querySelector('.mobile-menu-btn');
        const nav = this.querySelector('.main-nav');
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        // Update active nav link based on current page
        const currentPath = window.location.pathname;
        const links = this.querySelectorAll('.nav-links a');
        links.forEach(link => {
            if(link.getAttribute('href') && currentPath.includes(link.getAttribute('href'))) {
                link.classList.add('active');
            } else if (currentPath.endsWith('/') && link.getAttribute('href') === 'index.html') {
                link.classList.add('active');
            }
        });
    }
}

class AppFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="main-footer">
                <div class="container footer-grid">
                    <div class="footer-brand">
                        <h3 class="footer-logo">Aamwale<span>.</span></h3>
                        <p class="footer-desc">Premium, farm-fresh Devgad & Ratnagiri Alphonso Mangoes delivered directly from Konkan farms to your doorstep.</p>
                        <div class="social-links">
                            <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg></a>
                            <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>
                        </div>
                    </div>
                    <div class="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="index.html">Home</a></li>
                            <li><a href="shop.html">Shop Mangoes</a></li>
                            <li><a href="index.html#about">About Us</a></li>
                            <li><a href="contact.html">Contact Us</a></li>
                        </ul>
                    </div>
                    <div class="footer-contact">
                        <h4>Contact Us</h4>
                        <p>Phone: +91 98765 43210</p>
                        <p>Email: order@aamwale.com</p>
                        <p>Delivery Areas: Navi Mumbai, Mumbai, Thane, Panvel</p>
                    </div>
                </div>
                <div class="container footer-bottom">
                    <p>&copy; ${new Date().getFullYear()} Aamwale. All rights reserved.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('app-header', AppHeader);
customElements.define('app-footer', AppFooter);

// Sticky Header logic
window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});
