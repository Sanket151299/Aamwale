const productsData = {
    'p1': { 
        id: 'p1', 
        name: 'Premium Devgad Alphonso', 
        price: 1400, 
        image: 'images/devgad_alphonso_1776182187194.png', 
        desc: 'Authentic, naturally ripened Devgad Hapus with incredibly thin skin, mesmerizing aroma, and a rich, sweet flavor profile. Each mango is handpicked directly from our trusted partner farms in the Devgad taluka, ensuring the ultimate Alphonso experience.',
        stock: 'In Stock (Farm Fresh)',
        origin: 'Devgad, Maharashtra'
    },
    'p2': { 
        id: 'p2', 
        name: 'Ratnagiri Alphonso', 
        price: 1200, 
        image: 'images/ratnagiri_alphonso_1776182205122.png', 
        desc: 'The original Ratnagiri Hapus known worldwide for its pleasant aroma, golden-yellow flesh, and completely fibreless texture. Naturally ripened using grass, absolutely no carbide used.',
        stock: 'Limited Stock',
        origin: 'Ratnagiri, Maharashtra'
    },
    'p3': { 
        id: 'p3', 
        name: 'Gir Kesar Mango', 
        price: 900, 
        image: 'images/kesar_mango_1776182220520.png', 
        desc: 'Characterized by its saffron-colored appearance and distinct taste. Extremely sweet and juicy mangoes perfect for making Aamras or eating sliced. Also known as the queen of mangoes.',
        stock: 'In Stock',
        origin: 'Gir, Gujarat'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'p1'; // fallback to p1
    
    const product = productsData[id];
    const container = document.getElementById('product-container');

    if (!product) {
        container.innerHTML = '<h2 class="text-center" style="padding: 5rem 0;">Product not found :(</h2>';
        return;
    }

    // Set page title dynamically
    document.title = `${product.name} | Aamwale`;

    container.innerHTML = `
        <div class="product-layout">
            <div class="product-gallery">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info-sec">
                <span class="badge mb-2">100% Natural</span>
                <h1>${product.name}</h1>
                <div class="product-rating">
                    ★ ★ ★ ★ ★ (4.9/5 from 120 reviews)
                </div>
                
                <div class="product-price-large">
                    ₹${product.price} <span>/ dozen</span>
                </div>
                
                <div class="product-desc-large">
                    ${product.desc}
                </div>
                
                <div class="product-meta">
                    <p><strong>Availability:</strong> <span class="text-green font-weight-bold">${product.stock}</span></p>
                    <p><strong>Origin:</strong> ${product.origin}</p>
                    <p><strong>Delivery:</strong> 24-48 hours across MMR</p>
                </div>
                
                <div class="add-to-cart-widget">
                    <select class="qty-select" id="qty-selector">
                        <option value="1">1 Dozen</option>
                        <option value="2">2 Dozen</option>
                        <option value="3">3 Dozen</option>
                        <option value="4">4 Dozen</option>
                        <option value="5">5 Dozen</option>
                    </select>
                    <button class="btn btn-primary" id="add-btn" style="flex-grow: 1; font-size: 1.1rem; padding: 1rem;">Add to Cart</button>
                </div>
            </div>
        </div>
    `;

    document.getElementById('add-btn').addEventListener('click', () => {
        const qty = parseInt(document.getElementById('qty-selector').value, 10);
        Cart.addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: qty,
            image: product.image
        });
    });
});
