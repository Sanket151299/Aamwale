/**
 * Cart Manager using LocalStorage
 */
const Cart = {
    key: 'aamwale_cart',

    getItems() {
        try {
            const data = localStorage.getItem(this.key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Error reading cart', e);
            return [];
        }
    },

    saveItems(items) {
        localStorage.setItem(this.key, JSON.stringify(items));
        this.updateHeaderCount(items);
        window.dispatchEvent(new Event('cart-updated'));
    },

    addItem(product) {
        // product: { id, name, price, qty, image, unit }
        const items = this.getItems();
        const existing = items.find(item => item.id === product.id);
        
        if (existing) {
            existing.qty += product.qty;
        } else {
            items.push(product);
        }
        
        this.saveItems(items);
        this.showToast('Added to cart!');
    },

    removeItem(id) {
        const items = this.getItems().filter(item => item.id !== id);
        this.saveItems(items);
    },

    updateQty(id, newQty) {
        if (newQty < 1) return;
        const items = this.getItems();
        const item = items.find(i => i.id === id);
        if (item) {
            item.qty = newQty;
            this.saveItems(items);
        }
    },

    clear() {
        this.saveItems([]);
    },

    getCartTotal() {
        const items = this.getItems();
        return items.reduce((total, item) => total + (item.price * item.qty), 0);
    },

    updateHeaderCount(items = null) {
        if (!items) items = this.getItems();
        const count = items.reduce((sum, item) => sum + item.qty, 0);
        
        // Use requestAnimationFrame to ensure DOM is updated (especially Custom Elements)
        requestAnimationFrame(() => {
            const countElements = document.querySelectorAll('.cart-count');
            countElements.forEach(el => {
                el.textContent = count;
                // Add a small bump animation class
                el.classList.remove('bump');
                void el.offsetWidth; // trigger reflow
                el.classList.add('bump');
            });
        });
    },

    showToast(message) {
        // Create simple toast notification
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('visible'), 100);
        setTimeout(() => {
            toast.classList.remove('visible');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },
    
    init() {
        // Run after a slight delay to allow web components to render
        setTimeout(() => this.updateHeaderCount(), 100);
    }
};

// Initialize Cart UI
document.addEventListener('DOMContentLoaded', () => Cart.init());
