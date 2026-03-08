// ===== ELORA - Danh Sách Sản Phẩm JavaScript =====

// Dữ liệu sản phẩm mở rộng
const products = [
    // Serums
    {
        id: 1,
        name: "Tinh chất Thạch anh hồng",
        price: 1850000,
        originalPrice: 2200000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ",
        hoverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ",
        category: "serum",
        rating: 4.8,
        reviews: 124,
        badge: "sale",
        isNew: false,
        description: "Tinh chất dưỡng da với chiết xuất từ thạch anh hồng và hoa hồng Damask, giúp làm sáng da và cải thiện độ đàn hồi.",
        volume: "30ml",
        ingredients: ["Thạch anh hồng", "Hoa hồng Damask", "Vitamin C", "Hyaluronic Acid"],
        usage: "Sử dụng sau toner, thoa đều lên mặt và cổ vào buổi sáng và tối."
    },
    {
        id: 2,
        name: "Serum Phục hồi Lan Nam Phi",
        price: 2450000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ",
        category: "serum",
        rating: 4.9,
        reviews: 89,
        badge: "new",
        isNew: true,
        description: "Serum phục hồi da chuyên sâu với tinh chất lan Nam Phi quý hiếm, giúp tái tạo và nuôi dưỡng làn da từ sâu bên trong.",
        volume: "30ml"
    },
    
    // Cleansers
    {
        id: 3,
        name: "Sữa rửa mặt Velvet",
        price: 1350000,
        originalPrice: 1500000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgIffHWqA0MXEpH6a2PgNbbv7R3Sqg1Eo5m6d_Mpk_9nGeqN_jfTIbtFPBUj6x8BBYxKlIpWDpIWR6Lb7FzKmr-Z4k7M808KYHAHIxf8tFen5MQYQJcHjKDJpJ9X4fnceLf3Fz3sVNOlydmUfAdf6ewryoy-RwbQ6aEz2eQOdLIYoeatw9vMXWEq2QfpjQMKmngniBlhzYW4k93FSLV0zNFFc8z1K9Jpvs17MfoH1WE-YyNYD-bsIZwpwQidVnWSLYS5B6jHYGYFhO",
        category: "cleanser",
        rating: 4.7,
        reviews: 256,
        badge: "sale",
        isNew: false,
        description: "Sữa rửa mặt dạng balm với kết cấu mềm mượt như nhung, làm sạch sâu mà không làm khô da.",
        volume: "100ml"
    },
    {
        id: 4,
        name: "Tinh chất tẩy trang Hoa hồng",
        price: 890000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgIffHWqA0MXEpH6a2PgNbbv7R3Sqg1Eo5m6d_Mpk_9nGeqN_jfTIbtFPBUj6x8BBYxKlIpWDpIWR6Lb7FzKmr-Z4k7M808KYHAHIxf8tFen5MQYQJcHjKDJpJ9X4fnceLf3Fz3sVNOlydmUfAdf6ewryoy-RwbQ6aEz2eQOdLIYoeatw9vMXWEq2QfpjQMKmngniBlhzYW4k93FSLV0zNFFc8z1K9Jpvs17MfoH1WE-YyNYD-bsIZwpwQidVnWSLYS5B6jHYGYFhO",
        category: "cleanser",
        rating: 4.6,
        reviews: 178,
        badge: null,
        isNew: false,
        description: "Nước tẩy trang dịu nhẹ với chiết xuất hoa hồng Bulgaria, loại bỏ lớp trang điểm và bụi bẩn hiệu quả.",
        volume: "200ml"
    },
    
    // Oils
    {
        id: 5,
        name: "Tinh dầu dưỡng Peony",
        price: 2050000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfTjtnKK3A_mEdzrqECFoFA2kq729UszG9s6D4PNiYM5801Tfwpk_JDpp2mF9u5H10Kjhqr9RlUD9JzdUakkT9Bt27yHKU6kYITn-LtR5FRI8ugJVACT0cvx5KjOoWC27TM6WW5y4tb1Okt4winjraGAlCvF7e8QD6BTsVHA0RX2nACNqtPVWUrN_4Lid73SHaDM-T9wdtHp2kgY3kl0n9jIIxMPjoLdbwFdxXemyWR6Enwp_6BoJd89bZAXeoly3NsY6R5exHmd0H",
        category: "oil",
        rating: 4.8,
        reviews: 145,
        badge: null,
        isNew: true,
        description: "Tinh dầu dưỡng da từ hoa mẫu đơn, giàu omega và vitamin, giúp dưỡng ẩm và làm mềm da.",
        volume: "50ml"
    },
    {
        id: 6,
        name: "Dầu dưỡng sáng da Nghệ tây",
        price: 2750000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfTjtnKK3A_mEdzrqECFoFA2kq729UszG9s6D4PNiYM5801Tfwpk_JDpp2mF9u5H10Kjhqr9RlUD9JzdUakkT9Bt27yHKU6kYITn-LtR5FRI8ugJVACT0cvx5KjOoWC27TM6WW5y4tb1Okt4winjraGAlCvF7e8QD6BTsVHA0RX2nACNqtPVWUrN_4Lid73SHaDM-T9wdtHp2kgY3kl0n9jIIxMPjoLdbwFdxXemyWR6Enwp_6BoJd89bZAXeoly3NsY6R5exHmd0H",
        category: "oil",
        rating: 4.9,
        reviews: 67,
        badge: "new",
        isNew: true,
        description: "Dầu dưỡng sáng da cao cấp với nghệ tây và vitamin C, giúp làm sáng và đều màu da.",
        volume: "30ml"
    },
    
    // Creams
    {
        id: 7,
        name: "Kem dưỡng Silk",
        price: 1700000,
        originalPrice: 1900000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDySSiHGzA4_AzVrkJUbzUR0uqrkFyAR-DO7cnS02S-KRwpNn-b2DZZBGed07CMHdMaNvA9tNgbczrPUJZQR5ehHUrxgmmuAD3di6E-Whkb3Odq6emiHkSIMHIVsj9J9m8kFpKEkeoQxGKVcX9r687ISXdxd7ft8wr7ZQCzeK0n8RwDDi5L6BwKadfN4S57L5DHRXiFcY1I_qI6mbCjlMjYc5IlL5LD67oGMPvhVsoqtK83CywbEz783E-cLvECeiFOJtfJXprBa1jF",
        category: "cream",
        rating: 4.7,
        reviews: 234,
        badge: "sale",
        isNew: false,
        description: "Kem dưỡng ẩm với kết cấu mỏng nhẹ như lụa, thẩm thấu nhanh, cấp ẩm tức thì cho da mềm mại.",
        volume: "50ml"
    },
    {
        id: 8,
        name: "Kem dưỡng đa năng Hoa anh đào",
        price: 1550000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDySSiHGzA4_AzVrkJUbzUR0uqrkFyAR-DO7cnS02S-KRwpNn-b2DZZBGed07CMHdMaNvA9tNgbczrPUJZQR5ehHUrxgmmuAD3di6E-Whkb3Odq6emiHkSIMHIVsj9J9m8kFpKEkeoQxGKVcX9r687ISXdxd7ft8wr7ZQCzeK0n8RwDDi5L6BwKadfN4S57L5DHRXiFcY1I_qI6mbCjlMjYc5IlL5LD67oGMPvhVsoqtK83CywbEz783E-cLvECeiFOJtfJXprBa1jF",
        category: "cream",
        rating: 4.5,
        reviews: 98,
        badge: null,
        isNew: false,
        description: "Kem dưỡng đa năng với chiết xuất hoa anh đào, phù hợp cho mọi loại da, cấp ẩm và bảo vệ da.",
        volume: "50ml"
    },
    
    // Thêm sản phẩm để test phân trang
    {
        id: 9,
        name: "Mặt nạ đất sét Hoa cúc",
        price: 650000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIsNJZqWSTgdZiFzLYnmKi9519n9xrCxMsktHzqU6iwY4gPVxwibGt1j3zzCRxy8V09nETvEntyI9NWSMymZwTU1gteMRtPNfVP523qwzoBdxIxJxZJaPODCvrR0uOaVK9icvsSVqnXiPiKQOve9bxzeuf0-mEfQ1uJhh7sj-cRGgXFc_zj3kOGlO5Yo3spUyUDPe8_oRsBxHdEisYg6dSyR9Om_V5wJ3hstyd9bExziBzKYfXuIVEtiD0TkdVJ5HLdBG7ZV3WUO3s",
        category: "mask",
        rating: 4.6,
        reviews: 156,
        badge: null,
        isNew: false,
        description: "Mặt nạ đất sét trắng kết hợp hoa cúc, làm sạch sâu và se khít lỗ chân lông.",
        volume: "100ml"
    },
    {
        id: 10,
        name: "Toner cấp ẩm Hoa nhài",
        price: 750000,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIsNJZqWSTgdZiFzLYnmKi9519n9xrCxMsktHzqU6iwY4gPVxwibGt1j3zzCRxy8V09nETvEntyI9NWSMymZwTU1gteMRtPNfVP523qwzoBdxIxJxZJaPODCvrR0uOaVK9icvsSVqnXiPiKQOve9bxzeuf0-mEfQ1uJhh7sj-cRGgXFc_zj3kOGlO5Yo3spUyUDPe8_oRsBxHdEisYg6dSyR9Om_V5wJ3hstyd9bExziBzKYfXuIVEtiD0TkdVJ5HLdBG7ZV3WUO3s",
        category: "toner",
        rating: 4.7,
        reviews: 203,
        badge: "new",
        isNew: true,
        description: "Nước hoa hồng cấp ẩm với tinh chất hoa nhài, cân bằng độ pH và làm dịu da.",
        volume: "150ml"
    }
];

// State management
let currentState = {
    filter: 'all',
    sort: 'default',
    view: 'grid',
    page: 1,
    itemsPerPage: 8,
    searchTerm: ''
};

// Format currency
const formatCurrency = (price) => {
    return price.toLocaleString('vi-VN') + '₫';
};

// Render sản phẩm theo view
const renderProducts = (productsToRender) => {
    const container = document.getElementById('productContainer');
    if (!container) return;

    if (productsToRender.length === 0) {
        document.getElementById('emptyState').classList.remove('hidden');
        container.innerHTML = '';
        return;
    }

    document.getElementById('emptyState').classList.add('hidden');

    if (currentState.view === 'grid') {
        container.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8';
        container.innerHTML = productsToRender.map(product => renderGridItem(product)).join('');
    } else {
        container.className = 'flex flex-col gap-6';
        container.innerHTML = productsToRender.map(product => renderListItem(product)).join('');
    }
};

// Render grid item
const renderGridItem = (product) => {
    const badge = product.badge === 'sale' ? '<span class="product-badge sale">Giảm giá</span>' :
                  product.isNew ? '<span class="product-badge new">Mới</span>' : '';
    
    const originalPrice = product.originalPrice ? 
        `<span class="text-text-soft/40 line-through text-sm ml-2">${formatCurrency(product.originalPrice)}</span>` : '';

    return `
        <div class="group cursor-pointer product-card" data-product-id="${product.id}">
            <div class="product-image-container">
                <img class="product-image" 
                     src="${product.image}" 
                     alt="${product.name}"
                     loading="lazy">
                ${badge}
                <div class="product-actions">
                    <button class="action-btn" onclick="addToCart(event, ${product.id})" title="Thêm vào giỏ">
                        <span class="material-symbols-outlined">shopping_bag</span>
                    </button>
                    <button class="action-btn" onclick="quickView(event, ${product.id})" title="Xem nhanh">
                        <span class="material-symbols-outlined">visibility</span>
                    </button>
                    <button class="action-btn" onclick="addToWishlist(event, ${product.id})" title="Yêu thích">
                        <span class="material-symbols-outlined">favorite</span>
                    </button>
                </div>
            </div>
            <div class="mt-4">
                <div class="flex items-center gap-2 mb-2">
                    <div class="flex items-center">
                        ${renderStars(product.rating)}
                    </div>
                    <span class="text-xs text-text-soft/40">(${product.reviews})</span>
                </div>
                <h4 class="font-display text-xl mb-1 group-hover:text-accent transition-colors">${product.name}</h4>
                <div class="flex items-center">
                    <p class="text-accent font-light tracking-wider">${formatCurrency(product.price)}</p>
                    ${originalPrice}
                </div>
                <p class="text-xs text-text-soft/40 mt-2">${product.volume}</p>
            </div>
        </div>
    `;
};

// Render list item
const renderListItem = (product) => {
    const badge = product.badge === 'sale' ? '<span class="product-badge sale">Giảm giá</span>' :
                  product.isNew ? '<span class="product-badge new">Mới</span>' : '';

    return `
        <div class="product-list-item" data-product-id="${product.id}">
            <div class="product-image-container relative">
                <img class="product-image" src="${product.image}" alt="${product.name}">
                ${badge}
            </div>
            <div class="product-info">
                <div class="flex items-center gap-2 mb-2">
                    <div class="flex items-center">
                        ${renderStars(product.rating)}
                    </div>
                    <span class="text-xs text-text-soft/40">(${product.reviews} đánh giá)</span>
                </div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-meta">
                    <div class="product-meta-item">
                        <span class="material-symbols-outlined">inventory_2</span>
                        <span>${product.volume}</span>
                    </div>
                    <div class="product-meta-item">
                        <span class="material-symbols-outlined">category</span>
                        <span>${getCategoryName(product.category)}</span>
                    </div>
                </div>
                
                <div class="flex items-center justify-between mt-4">
                    <div>
                        <span class="text-2xl font-display text-accent">${formatCurrency(product.price)}</span>
                        ${product.originalPrice ? `<span class="text-sm text-text-soft/40 line-through ml-2">${formatCurrency(product.originalPrice)}</span>` : ''}
                    </div>
                    
                    <div class="flex gap-3">
                        <button class="bg-accent hover:bg-accent/80 text-white px-6 py-3 rounded-full transition-all text-xs tracking-[0.2em] uppercase" onclick="addToCart(event, ${product.id})">
                            Thêm vào giỏ
                        </button>
                        <button class="border border-accent/30 hover:bg-primary/20 text-text-soft w-12 h-12 rounded-full transition-all flex items-center justify-center" onclick="quickView(event, ${product.id})">
                            <span class="material-symbols-outlined text-accent">visibility</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
};

// Render sao đánh giá
const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="material-symbols-outlined text-sm text-accent">star</span>';
    }
    
    if (hasHalfStar) {
        stars += '<span class="material-symbols-outlined text-sm text-accent">star_half</span>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<span class="material-symbols-outlined text-sm text-text-soft/20">star</span>';
    }
    
    return stars;
};

// Lọc và sắp xếp sản phẩm
const filterAndSortProducts = () => {
    let filtered = [...products];
    
    // Lọc theo category
    if (currentState.filter !== 'all') {
        filtered = filtered.filter(p => p.category === currentState.filter);
    }
    
    // Lọc theo search term
    if (currentState.searchTerm) {
        const term = currentState.searchTerm.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(term) || 
            p.description.toLowerCase().includes(term)
        );
    }
    
    // Sắp xếp
    switch (currentState.sort) {
        case 'price-asc':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            filtered.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'newest':
            filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
            break;
        default:
            // Mặc định: sắp xếp theo id
            filtered.sort((a, b) => a.id - b.id);
    }
    
    return filtered;
};

// Phân trang
const paginateProducts = (filteredProducts) => {
    const start = (currentState.page - 1) * currentState.itemsPerPage;
    const end = start + currentState.itemsPerPage;
    return filteredProducts.slice(start, end);
};

// Render phân trang
const renderPagination = (totalItems) => {
    const totalPages = Math.ceil(totalItems / currentState.itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = `
        <button class="pagination-btn" onclick="changePage(${currentState.page - 1})" ${currentState.page === 1 ? 'disabled' : ''}>
            <span class="material-symbols-outlined">chevron_left</span>
        </button>
    `;
    
    // Hiển thị tối đa 5 trang
    let startPage = Math.max(1, currentState.page - 2);
    let endPage = Math.min(totalPages, startPage + 4);
    
    if (endPage - startPage < 4) {
        startPage = Math.max(1, endPage - 4);
    }
    
    if (startPage > 1) {
        html += `<button class="pagination-btn" onclick="changePage(1)">1</button>`;
        if (startPage > 2) {
            html += `<span class="px-2">...</span>`;
        }
    }
    
    for (let i = startPage; i <= endPage; i++) {
        html += `
            <button class="pagination-btn ${i === currentState.page ? 'active' : ''}" onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }
    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            html += `<span class="px-2">...</span>`;
        }
        html += `<button class="pagination-btn" onclick="changePage(${totalPages})">${totalPages}</button>`;
    }
    
    html += `
        <button class="pagination-btn" onclick="changePage(${currentState.page + 1})" ${currentState.page === totalPages ? 'disabled' : ''}>
            <span class="material-symbols-outlined">chevron_right</span>
        </button>
    `;
    
    pagination.innerHTML = html;
};

// Thay đổi trang
window.changePage = (page) => {
    currentState.page = page;
    updateProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Cập nhật products
const updateProducts = () => {
    const filtered = filterAndSortProducts();
    const paginated = paginateProducts(filtered);
    renderProducts(paginated);
    renderPagination(filtered.length);
    updateFilterTags();
};

// Update filter tags
const updateFilterTags = () => {
    const tagsContainer = document.getElementById('filterTags');
    let tags = [];
    
    if (currentState.filter !== 'all') {
        tags.push({
            type: 'category',
            label: `Danh mục: ${getCategoryName(currentState.filter)}`
        });
    }
    
    if (currentState.searchTerm) {
        tags.push({
            type: 'search',
            label: `Tìm kiếm: "${currentState.searchTerm}"`
        });
    }
    
    if (currentState.sort !== 'default') {
        const sortLabels = {
            'price-asc': 'Giá: Thấp đến cao',
            'price-desc': 'Giá: Cao đến thấp',
            'name-asc': 'Tên: A-Z',
            'name-desc': 'Tên: Z-A',
            'newest': 'Mới nhất'
        };
        tags.push({
            type: 'sort',
            label: `Sắp xếp: ${sortLabels[currentState.sort]}`
        });
    }
    
    tagsContainer.innerHTML = tags.map(tag => `
        <span class="filter-tag">
            ${tag.label}
            <span class="remove-filter" onclick="removeFilter('${tag.type}')">✕</span>
        </span>
    `).join('');
};

// Xóa filter
window.removeFilter = (type) => {
    switch (type) {
        case 'category':
            currentState.filter = 'all';
            document.querySelectorAll('.filter-tab').forEach(tab => {
                tab.classList.toggle('active', tab.dataset.filter === 'all');
            });
            break;
        case 'search':
            currentState.searchTerm = '';
            document.getElementById('searchInput').value = '';
            break;
        case 'sort':
            currentState.sort = 'default';
            document.getElementById('sortSelect').value = 'default';
            break;
    }
    
    currentState.page = 1;
    updateProducts();
};

// Xóa tất cả filters
document.getElementById('clearFilters')?.addEventListener('click', () => {
    currentState.filter = 'all';
    currentState.sort = 'default';
    currentState.searchTerm = '';
    currentState.page = 1;
    
    // Reset UI
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.filter === 'all');
    });
    document.getElementById('sortSelect').value = 'default';
    document.getElementById('searchInput').value = '';
    
    updateProducts();
});

// Xử lý filter tabs
document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        currentState.filter = tab.dataset.filter;
        currentState.page = 1;
        updateProducts();
    });
});

// Xử lý sort
document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    currentState.sort = e.target.value;
    currentState.page = 1;
    updateProducts();
});

// Xử lý view toggle
document.querySelectorAll('.view-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.view-toggle').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        currentState.view = btn.dataset.view;
        updateProducts();
    });
});

// Xử lý search
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            currentState.searchTerm = e.target.value.trim();
            currentState.page = 1;
            updateProducts();
        }, 500);
    });
}

// Thêm vào giỏ hàng
window.addToCart = (event, productId) => {
    event.stopPropagation();
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const cart = JSON.parse(localStorage.getItem('elora_cart')) || [];
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('elora_cart', JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    
    showToast(`Đã thêm ${product.name} vào giỏ hàng`, 'success');
};

// Xem nhanh sản phẩm
window.quickView = (event, productId) => {
    event.stopPropagation();
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Tạo modal quick view
    const modal = document.createElement('div');
    modal.className = 'modal-overlay active';
    modal.innerHTML = `
        <div class="modal-content p-8">
            <div class="flex justify-between items-start mb-6">
                <h2 class="text-3xl font-display">${product.name}</h2>
                <button class="p-2 hover:bg-primary/20 rounded-full transition-colors" onclick="this.closest('.modal-overlay').remove()">
                    <span class="material-symbols-outlined">close</span>
                </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="aspect-square rounded-2xl overflow-hidden bg-primary/10">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
                </div>
                
                <div>
                    <div class="flex items-center gap-2 mb-4">
                        <div class="flex items-center">
                            ${renderStars(product.rating)}
                        </div>
                        <span class="text-sm text-text-soft/40">(${product.reviews} đánh giá)</span>
                    </div>
                    
                    <p class="text-3xl font-display text-accent mb-4">${formatCurrency(product.price)}</p>
                    
                    <p class="text-text-soft/70 mb-6">${product.description}</p>
                    
                    <div class="space-y-4 mb-8">
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-accent">inventory_2</span>
                            <span>Dung tích: ${product.volume}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <span class="material-symbols-outlined text-accent">category</span>
                            <span>Danh mục: ${getCategoryName(product.category)}</span>
                        </div>
                    </div>
                    
                    <button class="w-full bg-accent hover:bg-accent/80 text-white font-medium py-4 rounded-full transition-all" onclick="addToCart(event, ${product.id}); this.closest('.modal-overlay').remove()">
                        Thêm vào giỏ hàng
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Đóng modal khi click outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
};

// Thêm vào wishlist
window.addToWishlist = (event, productId) => {
    event.stopPropagation();
    const product = products.find(p => p.id === productId);
    showToast(`Đã thêm ${product.name} vào danh sách yêu thích`, 'success');
};

// Helper function lấy tên category
const getCategoryName = (category) => {
    const categories = {
        'serum': 'Serum',
        'cleanser': 'Sữa rửa mặt',
        'oil': 'Tinh dầu',
        'cream': 'Kem dưỡng',
        'mask': 'Mặt nạ',
        'toner': 'Toner'
    };
    return categories[category] || category;
};

// Show toast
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

// Khởi tạo
document.addEventListener('DOMContentLoaded', () => {
    // Check for search param from URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    if (searchTerm) {
        currentState.searchTerm = searchTerm;
        document.getElementById('searchInput').value = searchTerm;
    }
    
    updateProducts();
    
    // Mobile menu
    const menuButton = document.getElementById('menuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('show');
            menuButton.querySelector('.material-symbols-outlined').textContent = 
                mobileMenu.classList.contains('show') ? 'close' : 'menu';
        });
    }
});

// Xử lý khi page focus
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Update cart notification
        const cart = JSON.parse(localStorage.getItem('elora_cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        const notification = document.getElementById('cartNotification');
        if (totalItems > 0) {
            notification.classList.add('active');
        } else {
            notification.classList.remove('active');
        }
    }
});