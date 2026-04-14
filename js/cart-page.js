document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cart-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    function renderCart() {
        const items = Cart.getItems();
        
        if (items.length === 0) {
            container.innerHTML = `
                <div class="empty-cart-msg">
                    <h3>Your cart is empty</h3>
                    <p class="mb-4 mt-2">Looks like you haven't added any premium mangoes yet.</p>
                    <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
            subtotalEl.textContent = '₹0';
            totalEl.textContent = '₹0';
            checkoutBtn.style.pointerEvents = 'none';
            checkoutBtn.style.opacity = '0.5';
            return;
        }

        checkoutBtn.style.pointerEvents = 'auto';
        checkoutBtn.style.opacity = '1';

        container.innerHTML = items.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">₹${item.price} <span style="font-size: 0.8rem; font-weight: normal; color: #6b7280;">/ dozen</span></div>
                    <div class="cart-item-actions">
                        <div class="qty-control">
                            <button class="qty-btn minus" data-id="${item.id}">-</button>
                            <input type="text" class="qty-input" value="${item.qty}" readonly>
                            <button class="qty-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
                <div class="cart-item-total" style="font-weight: 600;">
                    ₹${item.price * item.qty}
                </div>
            </div>
        `).join('');

        const total = Cart.getCartTotal();
        subtotalEl.textContent = `₹${total}`;
        totalEl.textContent = `₹${total}`;

        // Bind events
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = Cart.getItems().find(i => i.id === id);
                if (item && item.qty > 1) {
                    Cart.updateQty(id, item.qty - 1);
                    renderCart();
                } else if (item && item.qty === 1) {
                    Cart.removeItem(id);
                    renderCart();
                }
            });
        });

        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = Cart.getItems().find(i => i.id === id);
                if (item) {
                    Cart.updateQty(id, item.qty + 1);
                    renderCart();
                }
            });
        });

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                Cart.removeItem(id);
                renderCart();
            });
        });
    }

    renderCart();

    // Listen to updates from other tabs/scripts
    window.addEventListener('cart-updated', renderCart);
});
