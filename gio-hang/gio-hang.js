// ===== ELORA - Giỏ Hàng JavaScript =====

// Dữ liệu sản phẩm gợi ý
const suggestedProducts = [
    {
        id: 2,
        name: "Serum Phục hồi Lan Nam Phi",
        price: 2450000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ"
    },
    {
        id: 4,
        name: "Tinh chất tẩy trang Hoa hồng",
        price: 890000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgIffHWqA0MXEpH6a2PgNbbv7R3Sqg1Eo5m6d_Mpk_9nGeqN_jfTIbtFPBUj6x8BBYxKlIpWDpIWR6Lb7FzKmr-Z4k7M808KYHAHIxf8tFen5MQYQJcHjKDJpJ9X4fnceLf3Fz3sVNOlydmUfAdf6ewryoy-RwbQ6aEz2eQOdLIYoeatw9vMXWEq2QfpjQMKmngniBlhzYW4k93FSLV0zNFFc8z1K9Jpvs17MfoH1WE-YyNYD-bsIZwpwQidVnWSLYS5B6jHYGYFhO"
    },
    {
        id: 6,
        name: "Dầu dưỡng sáng da Nghệ tây",
        price: 2750000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfTjtnKK3A_mEdzrqECFoFA2kq729UszG9s6D4PNiYM5801Tfwpk_JDpp2mF9u5H10Kjhqr9RlUD9JzdUakkT9Bt27yHKU6kYITn-LtR5FRI8ugJVACT0cvx5KjOoWC27TM6WW5y4tb1Okt4winjraGAlCvF7e8QD6BTsVHA0RX2nACNqtPVWUrN_4Lid73SHaDM-T9wdtHp2kgY3kl0n9jIIxMPjoLdbwFdxXemyWR6Enwp_6BoJd89bZAXeoly3NsY6R5exHmd0H"
    },
    {
        id: 8,
        name: "Kem dưỡng đa năng Hoa anh đào",
        price: 1550000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDySSiHGzA4_AzVrkJUbzUR0uqrkFyAR-DO7cnS02S-KRwpNn-b2DZZBGed07CMHdMaNvA9tNgbczrPUJZQR5ehHUrxgmmuAD3di6E-Whkb3Odq6emiHkSIMHIVsj9J9m8kFpKEkeoQxGKVcX9r687ISXdxd7ft8wr7ZQCzeK0n8RwDDi5L6BwKadfN4S57L5DHRXiFcY1I_qI6mbCjlMjYc5IlL5LD67oGMPvhVsoqtK83CywbEz783E-cLvECeiFOJtfJXprBa1jF"
    }
];

// State management
let cartItems = [];
let currentPromo = null;
let itemToRemove = null;

// Promo codes
const validPromos = {
    'WELCOME10': { discount: 0.1, type: 'percent', description: 'Giảm 10%' },
    'ELORA20': { discount: 0.2, type: 'percent', description: 'Giảm 20%' },
    'FREESHIP': { discount: 30000, type: 'fixed', description: 'Miễn phí vận chuyển' },
    'SALE50': { discount: 50000, type: 'fixed', description: 'Giảm 50.000₫' }
};

// Format currency
const formatCurrency = (price) => {
    return price.toLocaleString('vi-VN') + '₫';
};

// Load cart from localStorage
const loadCart = () => {
    try {
        cartItems = JSON.parse(localStorage.getItem('elora_cart')) || [];
        return cartItems;
    } catch (error) {
        console.error('Error loading cart:', error);
        cartItems = [];
        return [];
    }
};

// Save cart to localStorage
const saveCart = (items) => {
    try {
        localStorage.setItem('elora_cart', JSON.stringify(items));
        // Dispatch event để các component khác cập nhật
        window.dispatchEvent(new CustomEvent('cartUpdated', { detail: items }));
    } catch (error) {
        console.error('Error saving cart:', error);
    }
};

// Render cart items
const renderCartItems = () => {
    const container = document.getElementById('cartItemsContainer');
    const emptyState = document.getElementById('emptyCartState');
    const cartWithItems = document.getElementById('cartWithItems');
    const loadingState = document.getElementById('loadingState');
    const cartStatus = document.getElementById('cartStatus');

    if (!container) return;

    // Hide loading
    loadingState.classList.add('hidden');

    if (cartItems.length === 0) {
        // Show empty state
        emptyState.classList.remove('hidden');
        cartWithItems.classList.add('hidden');
        cartStatus.textContent = 'Giỏ hàng của bạn đang trống. Hãy thêm sản phẩm để tiếp tục.';
        return;
    }

    // Show cart with items
    emptyState.classList.add('hidden');
    cartWithItems.classList.remove('hidden');
    cartStatus.textContent = 'Kiểm tra và cập nhật giỏ hàng của bạn trước khi thanh toán';

    // Render items
    container.innerHTML = cartItems.map((item, index) => `
        <div class="cart-item flex flex-col sm:flex-row gap-6 py-6" data-item-id="${item.id}" data-item-index="${index}">
            <!-- Product Image -->
            <div class="cart-item-image">
                <img src="${item.image || item.thumb || 'https://via.placeholder.com/200x240/fce4ec/5d4037?text=ELORA'}" 
                     alt="${item.name}"
                     onerror="this.src='https://via.placeholder.com/200x240/fce4ec/5d4037?text=ELORA'">
            </div>

            <!-- Product Info -->
            <div class="flex-1">
                <div class="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                        <h4 class="font-display text-xl mb-1 hover:text-accent transition-colors">
                            <a href="../chi-tiet-san-pham/chi-tiet-san-pham.html?id=${item.id}">${item.name}</a>
                        </h4>
                        <p class="text-sm text-text-soft/60">
                            Dung tích: <span class="font-medium">${item.volume || '30ml'}</span>
                        </p>
                    </div>
                    <button class="remove-item" onclick="openRemoveModal(${item.id}, '${item.name}')">
                        <span class="material-symbols-outlined">delete</span>
                    </button>
                </div>

                <!-- Price and Quantity -->
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <div class="flex items-center gap-4">
                        <span class="text-xl font-display text-accent">${formatCurrency(item.price)}</span>
                        <span class="text-sm text-text-soft/40">x</span>
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>
                                <span class="material-symbols-outlined text-sm">remove</span>
                            </button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99" 
                                   onchange="updateQuantity(${item.id}, parseInt(this.value))">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                                <span class="material-symbols-outlined text-sm">add</span>
                            </button>
                        </div>
                    </div>
                    <div class="text-right">
                        <p class="text-sm text-text-soft/60">Tạm tính</p>
                        <p class="font-medium">${formatCurrency(item.price * item.quantity)}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
};

// Update cart totals
const updateCartTotals = () => {
    // Calculate subtotal
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('subtotal').textContent = formatCurrency(subtotal);
    document.getElementById('cartItemsCount').textContent = cartItems.length;

    // Calculate shipping
    let shipping = 30000; // Default shipping fee
    if (subtotal >= 1500000) {
        shipping = 0; // Free shipping for orders over 1.5M
    }
    document.getElementById('shippingFee').textContent = shipping === 0 ? 'Miễn phí' : formatCurrency(shipping);

    // Calculate discount
    let discount = 0;
    if (currentPromo && validPromos[currentPromo]) {
        const promo = validPromos[currentPromo];
        if (promo.type === 'percent') {
            discount = subtotal * promo.discount;
        } else {
            discount = promo.discount;
        }
        // Show discount row
        document.getElementById('discountRow').style.display = 'flex';
        document.getElementById('discount').textContent = `-${formatCurrency(discount)}`;
    } else {
        document.getElementById('discountRow').style.display = 'none';
    }

    // Calculate total
    const total = subtotal - discount + shipping;
    document.getElementById('total').textContent = formatCurrency(total);

    // Update tax info
    const taxInfo = document.getElementById('taxInfo');
    if (subtotal > 0) {
        taxInfo.textContent = `(Đã bao gồm VAT ${formatCurrency(subtotal * 0.1)})`;
    }
};

// Update quantity
window.updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const item = cartItems.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart(cartItems);
        renderCartItems();
        updateCartTotals();
    }
};

// Open remove confirmation modal
window.openRemoveModal = (productId, productName) => {
    itemToRemove = productId;
    const modal = document.getElementById('removeConfirmModal');
    const confirmText = document.getElementById('removeConfirmText');
    confirmText.textContent = `Bạn có chắc muốn xóa "${productName}" khỏi giỏ hàng?`;
    modal.classList.add('active');
};

// Close remove modal
window.closeRemoveModal = () => {
    document.getElementById('removeConfirmModal').classList.remove('active');
    itemToRemove = null;
};

// Confirm remove item
document.getElementById('confirmRemoveBtn')?.addEventListener('click', () => {
    if (itemToRemove) {
        // Find item element and add removing animation
        const itemElement = document.querySelector(`[data-item-id="${itemToRemove}"]`);
        if (itemElement) {
            itemElement.classList.add('removing');
            
            // Wait for animation to complete
            setTimeout(() => {
                cartItems = cartItems.filter(item => item.id !== itemToRemove);
                saveCart(cartItems);
                renderCartItems();
                updateCartTotals();
                closeRemoveModal();
                
                showToast('Đã xóa sản phẩm khỏi giỏ hàng', 'success');
            }, 300);
        } else {
            // If element not found, remove immediately
            cartItems = cartItems.filter(item => item.id !== itemToRemove);
            saveCart(cartItems);
            renderCartItems();
            updateCartTotals();
            closeRemoveModal();
        }
    }
});

// Open clear cart modal
document.getElementById('clearCartBtn')?.addEventListener('click', () => {
    document.getElementById('clearCartModal').classList.add('active');
});

// Close clear modal
window.closeClearModal = () => {
    document.getElementById('clearCartModal').classList.remove('active');
};

// Confirm clear cart
document.getElementById('confirmClearBtn')?.addEventListener('click', () => {
    cartItems = [];
    saveCart(cartItems);
    renderCartItems();
    updateCartTotals();
    closeClearModal();
    showToast('Đã xóa tất cả sản phẩm khỏi giỏ hàng', 'success');
});

// Apply promo code
document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
    const promoInput = document.getElementById('promoCode');
    const promoCode = promoInput.value.trim().toUpperCase();
    const successDiv = document.getElementById('promoSuccess');
    const errorDiv = document.getElementById('promoError');

    // Hide previous messages
    successDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');

    if (!promoCode) {
        errorDiv.textContent = 'Vui lòng nhập mã giảm giá';
        errorDiv.classList.remove('hidden');
        return;
    }

    if (validPromos[promoCode]) {
        currentPromo = promoCode;
        successDiv.classList.remove('hidden');
        updateCartTotals();
        
        // Clear input
        promoInput.value = '';
        
        // Auto hide success message after 3 seconds
        setTimeout(() => {
            successDiv.classList.add('hidden');
        }, 3000);
    } else {
        errorDiv.classList.remove('hidden');
        currentPromo = null;
        updateCartTotals();
    }
});

// Render suggested products
const renderSuggestedProducts = () => {
    const container = document.getElementById('suggestedProducts');
    if (!container) return;

    container.innerHTML = suggestedProducts.map(product => `
        <div class="suggested-card">
            <div class="suggested-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="suggested-info">
                <h4 class="suggested-title">${product.name}</h4>
                <p class="suggested-price">${formatCurrency(product.price)}</p>
                <button class="add-suggested" onclick="addSuggestedToCart(${product.id})">
                    Thêm vào giỏ
                </button>
            </div>
        </div>
    `).join('');
};

// Add suggested product to cart
window.addSuggestedToCart = (productId) => {
    const product = suggestedProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            ...product,
            volume: '30ml',
            quantity: 1
        });
    }

    saveCart(cartItems);
    renderCartItems();
    updateCartTotals();
    
    showToast(`Đã thêm ${product.name} vào giỏ hàng`, 'success');
};

// Show toast notification
const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
        <span class="material-symbols-outlined">${type === 'success' ? 'check_circle' : 'error'}</span>
        <span class="text-sm font-medium">${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
};

// Save cart notes
document.getElementById('cartNotes')?.addEventListener('input', (e) => {
    localStorage.setItem('elora_cart_notes', e.target.value);
});

// Load cart notes
const loadCartNotes = () => {
    const notes = localStorage.getItem('elora_cart_notes') || '';
    document.getElementById('cartNotes').value = notes;
};

// Mobile menu
const initMobileMenu = () => {
    const menuButton = document.getElementById('menuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('show');
            menuButton.querySelector('.material-symbols-outlined').textContent = 
                mobileMenu.classList.contains('show') ? 'close' : 'menu';
        });
    }
};

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Show loading state
    document.getElementById('loadingState').classList.remove('hidden');
    
    // Load cart data
    loadCart();
    
    // Render UI
    setTimeout(() => {
        renderCartItems();
        updateCartTotals();
        renderSuggestedProducts();
        loadCartNotes();
    }, 500); // Simulate loading delay
    
    initMobileMenu();
});

// Listen for cart updates from other tabs/windows
window.addEventListener('storage', (e) => {
    if (e.key === 'elora_cart') {
        loadCart();
        renderCartItems();
        updateCartTotals();
    }
});

// Listen for cart updates from other components
window.addEventListener('cartUpdated', (e) => {
    cartItems = e.detail;
    renderCartItems();
    updateCartTotals();
});

// Save cart before page unload
window.addEventListener('beforeunload', () => {
    if (cartItems.length > 0) {
        saveCart(cartItems);
    }
});





// Update the checkout button handler
document.getElementById('checkoutBtn')?.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (cartItems.length === 0) {
        showToast('Giỏ hàng trống!', 'error');
        return;
    }
    
    // Check if user is logged in
    const currentUser = window.currentUser ? window.currentUser() : null;
    
    if (!currentUser) {
        // Show login modal for checkout
        if (window.showCheckoutLoginModal) {
            window.showCheckoutLoginModal();
        }
    } else {
        // Proceed to checkout
        window.location.href = '../thanh-toan/thanh-toan.html';
    }
});

document.getElementById("checkoutBtn").addEventListener("click", function () {
    window.location.href = "../thanh-toan/thanh-toan.html";
});
