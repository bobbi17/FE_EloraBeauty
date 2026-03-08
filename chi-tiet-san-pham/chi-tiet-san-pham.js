// ===== ELORA - Chi Tiết Sản Phẩm JavaScript =====

// Dữ liệu sản phẩm mẫu (mở rộng từ danh sách sản phẩm)
const productData = {
    id: 1,
    name: "Tinh chất Thạch anh hồng",
    price: 1850000,
    originalPrice: 2200000,
    category: "serum",
    categoryName: "Serum",
    rating: 4.8,
    reviews: 124,
    badge: "sale",
    isNew: false,
    description: `Tinh chất dưỡng da cao cấp với chiết xuất từ thạch anh hồng và hoa hồng Damask, được nghiên cứu và phát triển bởi đội ngũ chuyên gia hàng đầu trong lĩnh vực mỹ phẩm thiên nhiên.

    Sản phẩm kết hợp tinh hoa từ thiên nhiên và công nghệ hiện đại, mang đến giải pháp chăm sóc da toàn diện, giúp làn da sáng mịn, đều màu và tràn đầy sức sống.`,
    shortDesc: "Tinh chất dưỡng da với chiết xuất từ thạch anh hồng và hoa hồng Damask, giúp làm sáng da và cải thiện độ đàn hồi.",
    volume: "30ml",
    availableVolumes: ["30ml", "50ml", "100ml"],
    stock: 15,
    ingredients: [
        {
            name: "Thạch anh hồng",
            description: "Khoáng chất tự nhiên giúp tăng cường năng lượng tích cực, cải thiện độ sáng và đàn hồi cho da.",
            icon: "diamond"
        },
        {
            name: "Hoa hồng Damask",
            description: "Chiết xuất từ cánh hoa hồng Bulgaria, giàu vitamin C và chất chống oxy hóa, giúp dưỡng sáng và làm dịu da.",
            icon: "local_florist"
        },
        {
            name: "Vitamin C",
            description: "Thành phần làm sáng da mạnh mẽ, giúp mờ thâm nám và bảo vệ da khỏi tác hại của môi trường.",
            icon: "brightness_5"
        },
        {
            name: "Hyaluronic Acid",
            description: "Cấp ẩm sâu, duy trì độ ẩm tự nhiên và làm đầy các nếp nhăn li ti.",
            icon: "water_drop"
        }
    ],
    fullIngredients: "Aqua, Rosa Damascena Flower Water, Glycerin, Propanediol, Quartz Extract, Ascorbic Acid (Vitamin C), Sodium Hyaluronate, Butyrospermum Parkii Butter, Squalane, Tocopherol (Vitamin E), Panthenol, Allantoin, Citric Acid, Sodium Benzoate, Potassium Sorbate, Parfum, Citronellol, Geraniol.",
    usage: [
        {
            step: 1,
            title: "Làm sạch da",
            description: "Rửa mặt sạch với sữa rửa mặt dịu nhẹ, lau khô bằng khăn mềm."
        },
        {
            step: 2,
            title: "Thoa toner",
            description: "Sử dụng toner để cân bằng độ pH và giúp da hấp thụ dưỡng chất tốt hơn."
        },
        {
            step: 3,
            title: "Lấy serum",
            description: "Lấy 2-3 giọt serum ra lòng bàn tay, làm ấm nhẹ."
        },
        {
            step: 4,
            title: "Thoa đều lên mặt",
            description: "Vỗ nhẹ nhàng lên da mặt và cổ theo chuyển động hướng lên trên."
        },
        {
            step: 5,
            title: "Kết hợp massage",
            description: "Massage nhẹ nhàng trong 1-2 phút để tinh chất thẩm thấu sâu hơn."
        },
        {
            step: 6,
            title: "Khóa ẩm",
            description: "Sử dụng kem dưỡng để khóa ẩm và hoàn thiện quy trình."
        }
    ],
    images: [
        {
            main: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ",
            thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ"
        },
        {
            main: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ",
            thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ"
        },
        {
            main: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ",
            thumb: "https://lh3.googleusercontent.com/aida-public/AB6AXuAosKy9vgZbdJqYh7OlZ3vmdVpVnpY_Wkzyg1BSDd3qF3Ur1u0mb5GoroG-TvCw_fjARd6ZqHsL9NVgj8nsxtnJ73xd2MTYpB730MRTm7M41AxsAbf3dy8G3shqog-oQrgTbLuy2nzI_f9s_8ItTUNFSuzTVv1KjGyEjtfqF6W24hGZgirQ_Vizli2-wjAbeehzZwxm0lrpYLW1b23nwWCBjvCS8sQ7-3GsvbxwUap8avQSDyW_3xTuoHwU-FVdF14E5-A2AorfopQJ"
        }
    ],
    reviews: [
        {
            id: 1,
            user: "Nguyễn Thị Hương",
            avatar: "NH",
            rating: 5,
            date: "15/03/2024",
            title: "Sản phẩm tuyệt vời!",
            content: "Mình đã sử dụng được 2 tuần và thấy da sáng hơn rõ rệt. Serum thẩm thấu nhanh, không gây nhờn rít. Mùi hương nhẹ nhàng, dễ chịu.",
            images: [],
            helpful: 24
        },
        {
            id: 2,
            user: "Trần Minh Anh",
            avatar: "MA",
            rating: 5,
            date: "10/03/2024",
            title: "Rất hài lòng",
            content: "Bao bì đẹp, chất lượng tốt. Mình dùng da mềm và căng bóng hơn. Sẽ ủng hộ dài dài.",
            images: [],
            helpful: 18
        },
        {
            id: 3,
            user: "Lê Thùy Dương",
            avatar: "LD",
            rating: 4,
            date: "05/03/2024",
            title: "Sản phẩm ok",
            content: "Dùng khá tốt, da mịn hơn. Giá hơi cao nhưng xứng đáng.",
            images: [],
            helpful: 12
        }
    ],
    relatedProducts: [
        {
            id: 3,
            name: "Sữa rửa mặt Velvet",
            price: 1350000,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgIffHWqA0MXEpH6a2PgNbbv7R3Sqg1Eo5m6d_Mpk_9nGeqN_jfTIbtFPBUj6x8BBYxKlIpWDpIWR6Lb7FzKmr-Z4k7M808KYHAHIxf8tFen5MQYQJcHjKDJpJ9X4fnceLf3Fz3sVNOlydmUfAdf6ewryoy-RwbQ6aEz2eQOdLIYoeatw9vMXWEq2QfpjQMKmngniBlhzYW4k93FSLV0zNFFc8z1K9Jpvs17MfoH1WE-YyNYD-bsIZwpwQidVnWSLYS5B6jHYGYFhO"
        },
        {
            id: 5,
            name: "Tinh dầu dưỡng Peony",
            price: 2050000,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfTjtnKK3A_mEdzrqECFoFA2kq729UszG9s6D4PNiYM5801Tfwpk_JDpp2mF9u5H10Kjhqr9RlUD9JzdUakkT9Bt27yHKU6kYITn-LtR5FRI8ugJVACT0cvx5KjOoWC27TM6WW5y4tb1Okt4winjraGAlCvF7e8QD6BTsVHA0RX2nACNqtPVWUrN_4Lid73SHaDM-T9wdtHp2kgY3kl0n9jIIxMPjoLdbwFdxXemyWR6Enwp_6BoJd89bZAXeoly3NsY6R5exHmd0H"
        },
        {
            id: 7,
            name: "Kem dưỡng Silk",
            price: 1700000,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDySSiHGzA4_AzVrkJUbzUR0uqrkFyAR-DO7cnS02S-KRwpNn-b2DZZBGed07CMHdMaNvA9tNgbczrPUJZQR5ehHUrxgmmuAD3di6E-Whkb3Odq6emiHkSIMHIVsj9J9m8kFpKEkeoQxGKVcX9r687ISXdxd7ft8wr7ZQCzeK0n8RwDDi5L6BwKadfN4S57L5DHRXiFcY1I_qI6mbCjlMjYc5IlL5LD67oGMPvhVsoqtK83CywbEz783E-cLvECeiFOJtfJXprBa1jF"
        },
        {
            id: 9,
            name: "Mặt nạ đất sét Hoa cúc",
            price: 650000,
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIsNJZqWSTgdZiFzLYnmKi9519n9xrCxMsktHzqU6iwY4gPVxwibGt1j3zzCRxy8V09nETvEntyI9NWSMymZwTU1gteMRtPNfVP523qwzoBdxIxJxZJaPODCvrR0uOaVK9icvsSVqnXiPiKQOve9bxzeuf0-mEfQ1uJhh7sj-cRGgXFc_zj3kOGlO5Yo3spUyUDPe8_oRsBxHdEisYg6dSyR9Om_V5wJ3hstyd9bExziBzKYfXuIVEtiD0TkdVJ5HLdBG7ZV3WUO3s"
        }
    ]
};

// Format currency
const formatCurrency = (price) => {
    return price.toLocaleString('vi-VN') + '₫';
};

// Render sao đánh giá
const renderStars = (rating, size = 'text-sm') => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += `<span class="material-symbols-outlined ${size} text-accent">star</span>`;
    }
    
    if (hasHalfStar) {
        stars += `<span class="material-symbols-outlined ${size} text-accent">star_half</span>`;
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += `<span class="material-symbols-outlined ${size} text-text-soft/20">star</span>`;
    }
    
    return stars;
};

// Khởi tạo Swiper gallery
let thumbnailSwiper, relatedSwiper;

const initSwipers = () => {
    // Thumbnail swiper
    thumbnailSwiper = new Swiper('.thumbnail-swiper', {
        spaceBetween: 10,
        slidesPerView: 4,
        freeMode: true,
        watchSlidesProgress: true,
    });

    // Main swiper (sẽ được khởi tạo sau khi có dữ liệu)
    new Swiper('.main-swiper', {
        spaceBetween: 10,
        thumbs: {
            swiper: thumbnailSwiper,
        },
    });

    // Related products swiper
    relatedSwiper = new Swiper('.related-swiper', {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next-related',
            prevEl: '.swiper-button-prev-related',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
            1280: {
                slidesPerView: 4,
            },
        },
    });
};

// Render product details
const renderProductDetails = () => {
    // Update breadcrumb
    document.getElementById('breadcrumb-product').textContent = productData.name;
    
    // Update product images
    const mainImage = document.getElementById('mainProductImage');
    mainImage.src = productData.images[0].main;
    mainImage.alt = productData.name;
    
    // Render thumbnails
    const thumbnailWrapper = document.getElementById('thumbnailWrapper');
    thumbnailWrapper.innerHTML = productData.images.map((img, index) => `
        <div class="swiper-slide">
            <img src="${img.thumb}" alt="${productData.name} ${index + 1}" class="w-full h-full object-cover">
        </div>
    `).join('');
    
    // Update badges
    const badgesContainer = document.getElementById('productBadges');
    let badges = '';
    if (productData.badge === 'sale') {
        badges += '<span class="bg-accent text-white px-4 py-2 rounded-full text-xs font-medium">Giảm giá</span>';
    }
    if (productData.isNew) {
        badges += '<span class="bg-rose-gold text-white px-4 py-2 rounded-full text-xs font-medium">Mới</span>';
    }
    badgesContainer.innerHTML = badges;
    
    // Update product info
    document.getElementById('productCategory').textContent = productData.categoryName;
    document.getElementById('productName').textContent = productData.name;
    document.getElementById('productRating').innerHTML = renderStars(productData.rating, 'text-lg');
    document.getElementById('reviewCount').textContent = `${productData.reviews} đánh giá`;
    document.getElementById('productPrice').textContent = formatCurrency(productData.price);
    
    if (productData.originalPrice) {
        document.getElementById('productOriginalPrice').textContent = formatCurrency(productData.originalPrice);
        const discount = Math.round((1 - productData.price / productData.originalPrice) * 100);
        document.getElementById('productDiscount').textContent = `-${discount}%`;
    } else {
        document.getElementById('productOriginalPrice').style.display = 'none';
        document.getElementById('productDiscount').style.display = 'none';
    }
    
    document.getElementById('productShortDesc').textContent = productData.shortDesc;
    document.getElementById('stockInfo').textContent = `Còn ${productData.stock} sản phẩm`;
    
    // Render volume options
    const volumeOptions = document.getElementById('volumeOptions');
    volumeOptions.innerHTML = productData.availableVolumes.map((volume, index) => `
        <button class="volume-option ${index === 0 ? 'active' : ''} px-6 py-3 rounded-full border border-accent/30 hover:border-accent transition-all">
            ${volume}
        </button>
    `).join('');
    
    // Render description
    document.getElementById('productDescription').innerHTML = `
        <p class="mb-4">${productData.description}</p>
        <p>Sản phẩm phù hợp với mọi loại da, đặc biệt là da khô, da thiếu sức sống và da không đều màu.</p>
    `;
    
    // Render ingredients
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = productData.ingredients.map(ingredient => `
        <div class="ingredient-item">
            <div class="ingredient-icon">
                <span class="material-symbols-outlined">${ingredient.icon}</span>
            </div>
            <h4 class="font-display text-lg mb-2">${ingredient.name}</h4>
            <p class="text-sm text-text-soft/60">${ingredient.description}</p>
        </div>
    `).join('');
    
    document.getElementById('fullIngredients').textContent = productData.fullIngredients;
    
    // Render usage steps
    const usageSteps = document.getElementById('usageSteps');
    usageSteps.innerHTML = productData.usage.map(step => `
        <div class="usage-step">
            <div class="step-number">${step.step}</div>
            <div>
                <h4 class="font-display text-lg mb-2">${step.title}</h4>
                <p class="text-text-soft/60">${step.description}</p>
            </div>
        </div>
    `).join('');
    
    // Render reviews
    const reviewsList = document.getElementById('reviewsList');
    reviewsList.innerHTML = productData.reviews.map(review => `
        <div class="review-item">
            <div class="flex items-start gap-4 mb-4">
                <div class="review-avatar">
                    ${review.avatar}
                </div>
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-2">
                        <h4 class="font-medium">${review.user}</h4>
                        <span class="text-xs text-text-soft/40">${review.date}</span>
                    </div>
                    <div class="flex items-center gap-2 mb-3">
                        <div class="flex items-center">
                            ${renderStars(review.rating, 'text-sm')}
                        </div>
                        <span class="text-xs text-text-soft/40">${review.rating}/5</span>
                    </div>
                    <h5 class="font-medium mb-2">${review.title}</h5>
                    <p class="text-sm text-text-soft/60 mb-4">${review.content}</p>
                    
                    <div class="flex items-center gap-4">
                        <button class="flex items-center gap-1 text-xs text-text-soft/40 hover:text-accent transition-colors" onclick="markHelpful(${review.id})">
                            <span class="material-symbols-outlined text-sm">thumb_up</span>
                            Hữu ích (${review.helpful})
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('avgRating').textContent = productData.rating;
    document.getElementById('avgRatingStars').innerHTML = renderStars(productData.rating, 'text-2xl');
    document.getElementById('totalReviews').textContent = `${productData.reviews} đánh giá`;
    
    // Render related products
    const relatedWrapper = document.getElementById('relatedProductsWrapper');
    relatedWrapper.innerHTML = productData.relatedProducts.map(product => `
        <div class="swiper-slide">
            <div class="related-product-card cursor-pointer" onclick="viewProduct(${product.id})">
                <div class="related-product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="related-product-info">
                    <h4 class="related-product-title">${product.name}</h4>
                    <p class="related-product-price">${formatCurrency(product.price)}</p>
                </div>
            </div>
        </div>
    `).join('');
};

// Xử lý tabs
const initTabs = () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.add('hidden'));
            
            // Add active class to current tab
            btn.classList.add('active');
            
            // Show corresponding pane
            const tabId = btn.dataset.tab;
            document.getElementById(`${tabId}Tab`).classList.remove('hidden');
        });
    });
};

// Xử lý quantity
const initQuantity = () => {
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const quantityInput = document.getElementById('quantity');
    
    decreaseBtn.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value > 1) {
            quantityInput.value = value - 1;
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value < productData.stock) {
            quantityInput.value = value + 1;
        }
    });
    
    quantityInput.addEventListener('change', () => {
        let value = parseInt(quantityInput.value);
        if (value < 1) quantityInput.value = 1;
        if (value > productData.stock) quantityInput.value = productData.stock;
    });
};

// Xử lý volume selection
const initVolumeSelection = () => {
    document.querySelectorAll('.volume-option').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.volume-option').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Có thể thay đổi giá dựa trên volume ở đây
            // price = basePrice * volume multiplier
        });
    });
};

// Xử lý wishlist
const initWishlist = () => {
    const wishlistBtn = document.getElementById('wishlistBtn');
    const icon = wishlistBtn.querySelector('.material-symbols-outlined');
    
    // Check if product is in wishlist
    const wishlist = JSON.parse(localStorage.getItem('elora_wishlist')) || [];
    if (wishlist.some(item => item.id === productData.id)) {
        icon.style.fontVariationSettings = "'FILL' 1";
        icon.classList.add('text-accent');
    }
    
    wishlistBtn.addEventListener('click', () => {
        const wishlist = JSON.parse(localStorage.getItem('elora_wishlist')) || [];
        const index = wishlist.findIndex(item => item.id === productData.id);
        
        if (index === -1) {
            // Add to wishlist
            wishlist.push({
                id: productData.id,
                name: productData.name,
                price: productData.price,
                image: productData.images[0].thumb
            });
            icon.style.fontVariationSettings = "'FILL' 1";
            icon.classList.add('text-accent');
            showToast('Đã thêm vào danh sách yêu thích', 'success');
        } else {
            // Remove from wishlist
            wishlist.splice(index, 1);
            icon.style.fontVariationSettings = "'FILL' 0";
            icon.classList.remove('text-accent');
            showToast('Đã xóa khỏi danh sách yêu thích', 'success');
        }
        
        localStorage.setItem('elora_wishlist', JSON.stringify(wishlist));
    });
};

// Xử lý thêm vào giỏ hàng
const handleAddToCart = () => {
    const quantity = parseInt(document.getElementById('quantity').value);
    const selectedVolume = document.querySelector('.volume-option.active')?.textContent || productData.volume;
    
    const cartItem = {
        id: productData.id,
        name: productData.name,
        price: productData.price,
        volume: selectedVolume,
        quantity: quantity,
        image: productData.images[0].thumb
    };
    
    // Add to cart using eloraUtils
    if (window.eloraUtils) {
        window.eloraUtils.addToCart(cartItem);
        showQuickAddModal(cartItem);
    } else {
        // Fallback
        const cart = JSON.parse(localStorage.getItem('elora_cart')) || [];
        const existingItem = cart.find(item => item.id === productData.id && item.volume === selectedVolume);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push(cartItem);
        }
        
        localStorage.setItem('elora_cart', JSON.stringify(cart));
        window.dispatchEvent(new CustomEvent('cartUpdated'));
        showQuickAddModal(cartItem);
    }
};

// Hiển thị modal thêm vào giỏ
const showQuickAddModal = (item) => {
    const modal = document.getElementById('quickAddModal');
    const content = document.getElementById('quickAddContent');
    
    content.innerHTML = `
        <div class="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
        </div>
        <div>
            <h4 class="font-display text-lg mb-1">${item.name}</h4>
            <p class="text-sm text-text-soft/60 mb-2">Dung tích: ${item.volume} | Số lượng: ${item.quantity}</p>
            <p class="text-accent font-medium">${formatCurrency(item.price * item.quantity)}</p>
        </div>
    `;
    
    modal.classList.add('active');
};

// Đóng modal
window.closeQuickAddModal = () => {
    document.getElementById('quickAddModal').classList.remove('active');
};

// Xem sản phẩm liên quan
window.viewProduct = (productId) => {
    window.location.href = `chi-tiet-san-pham.html?id=${productId}`;
};

// Đánh dấu hữu ích
window.markHelpful = (reviewId) => {
    showToast('Cảm ơn bạn đã đánh giá!', 'success');
};

// Hiển thị toast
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

// Xử lý mua ngay
document.getElementById('buyNowBtn')?.addEventListener('click', () => {
    handleAddToCart();
    setTimeout(() => {
        window.location.href = '../gio-hang/gio-hang.html';
    }, 500);
});

// Xử lý thêm vào giỏ
document.getElementById('addToCartBtn')?.addEventListener('click', handleAddToCart);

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

// Khởi tạo
document.addEventListener('DOMContentLoaded', () => {
    renderProductDetails();
    initTabs();
    initQuantity();
    initVolumeSelection();
    initWishlist();
    initMobileMenu();
    initSwipers();
    
    // Check for product ID in URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (productId) {
        // Load product by ID (có thể gọi API ở đây)
        console.log('Loading product:', productId);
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
        
        // Update wishlist button state
        const wishlistBtn = document.getElementById('wishlistBtn');
        if (wishlistBtn) {
            const wishlist = JSON.parse(localStorage.getItem('elora_wishlist')) || [];
            const icon = wishlistBtn.querySelector('.material-symbols-outlined');
            if (wishlist.some(item => item.id === productData.id)) {
                icon.style.fontVariationSettings = "'FILL' 1";
                icon.classList.add('text-accent');
            } else {
                icon.style.fontVariationSettings = "'FILL' 0";
                icon.classList.remove('text-accent');
            }
        }
    }
});

// Floating buy button on mobile
window.addEventListener('scroll', () => {
    const floatingBuy = document.querySelector('.floating-buy');
    if (!floatingBuy) return;
    
    const productInfo = document.querySelector('.product-info');
    if (!productInfo) return;
    
    const productInfoBottom = productInfo.getBoundingClientRect().bottom;
    
    if (window.innerWidth <= 768 && productInfoBottom < 0) {
        floatingBuy.classList.add('show');
    } else {
        floatingBuy.classList.remove('show');
    }
});