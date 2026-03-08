// ===== ELORA - XÁC THỰC NGƯỜI DÙNG =====

// ============================================
// BIẾN TOÀN CỤC
// ============================================

/** @type {Object|null} Thông tin người dùng hiện tại */
let currentUser = null;

/** @type {boolean} Đánh dấu đang chờ chuyển đến thanh toán sau khi đăng nhập */
let pendingCheckout = false;

// ============================================
// KHỞI TẠO & LOAD DỮ LIỆU
// ============================================

/**
 * Tải thông tin người dùng từ localStorage khi load trang
 */
const loadUser = () => {
    try {
        // Kiểm tra cả localStorage và sessionStorage
        const savedUser = localStorage.getItem('elora_user') || sessionStorage.getItem('elora_user');
        if (savedUser) {
            currentUser = JSON.parse(savedUser);
            updateUIBasedOnAuth();
            
            // Hợp nhất giỏ hàng ẩn danh với giỏ hàng người dùng
            mergeGuestCartWithUserCart();
        } else {
            // Không có user, đảm bảo UI ở trạng thái chưa đăng nhập
            updateUIBasedOnAuth();
        }
    } catch (error) {
        console.error('Lỗi khi tải thông tin người dùng:', error);
        updateUIBasedOnAuth();
    }
};

// ============================================
// QUẢN LÝ GIỎ HÀNG THEO NGƯỜI DÙNG
// ============================================

/**
 * Hợp nhất giỏ hàng ẩn danh (guest) vào giỏ hàng của người dùng sau khi đăng nhập
 */
const mergeGuestCartWithUserCart = () => {
    const guestCart = JSON.parse(localStorage.getItem('elora_cart_guest')) || [];
    const userCart = JSON.parse(localStorage.getItem(`elora_cart_${currentUser?.id}`)) || [];
    
    if (guestCart.length > 0) {
        const mergedCart = [...userCart];
        
        guestCart.forEach(guestItem => {
            const existingItem = mergedCart.find(item => 
                item.id === guestItem.id && item.volume === guestItem.volume
            );
            
            if (existingItem) {
                existingItem.quantity += guestItem.quantity;
            } else {
                mergedCart.push(guestItem);
            }
        });
        
        localStorage.setItem(`elora_cart_${currentUser.id}`, JSON.stringify(mergedCart));
        localStorage.removeItem('elora_cart_guest');
        updateCurrentCart(mergedCart);
        
        showToast('✅ Đã đồng bộ giỏ hàng của bạn!', 'success');
    } else {
        const cart = JSON.parse(localStorage.getItem(`elora_cart_${currentUser.id}`)) || [];
        updateCurrentCart(cart);
    }
};

/**
 * Cập nhật giỏ hàng hiện tại dựa trên trạng thái đăng nhập
 */
const updateCurrentCart = (cart) => {
    if (currentUser) {
        localStorage.setItem(`elora_cart_${currentUser.id}`, JSON.stringify(cart));
    } else {
        localStorage.setItem('elora_cart_guest', JSON.stringify(cart));
    }
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
};

/**
 * Lấy giỏ hàng hiện tại dựa trên trạng thái đăng nhập
 */
const getCurrentCart = () => {
    if (currentUser) {
        return JSON.parse(localStorage.getItem(`elora_cart_${currentUser.id}`)) || [];
    } else {
        return JSON.parse(localStorage.getItem('elora_cart_guest')) || [];
    }
};

// ============================================
// CẬP NHẬT GIAO DIỆN THEO TRẠNG THÁI
// ============================================

/**
 * Cập nhật giao diện dựa trên trạng thái đăng nhập
 */
const updateUIBasedOnAuth = () => {
    const userIcon = document.getElementById('userIcon');
    const userNameDisplay = document.getElementById('userNameDisplay');
    const userDropdown = document.getElementById('userDropdown');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (currentUser) {
        // ===== ĐÃ ĐĂNG NHẬP =====
        if (userIcon) userIcon.textContent = 'account_circle';
        
        if (userNameDisplay) {
            userNameDisplay.textContent = currentUser.name.split(' ').pop(); // Hiển thị tên
            userNameDisplay.onclick = null; // Bỏ onclick chuyển trang đăng nhập
            userNameDisplay.style.cursor = 'default';
        }
        
        // Cập nhật dropdown menu
        if (userDropdown) {
            userDropdown.innerHTML = `
                <div class="py-2">
                    <!-- Thông tin người dùng -->
                    <div class="px-4 py-3 border-b border-primary/30">
                        <p class="text-sm font-medium">${currentUser?.name || 'User'}</p>
                        <p class="text-xs text-text-soft/40">${currentUser?.email || ''}</p>
                    </div>
                    
                    <!-- Các liên kết -->
                    <a href="../theo-doi-don-hang/theo-doi-don-hang.html" class="block px-4 py-3 text-sm hover:bg-primary/20 transition-colors">
                        <span class="material-symbols-outlined text-sm align-middle mr-2">receipt</span>
                        📦 Đơn hàng của tôi
                    </a>
                    <a href="#" class="block px-4 py-3 text-sm hover:bg-primary/20 transition-colors">
                        <span class="material-symbols-outlined text-sm align-middle mr-2">favorite</span>
                        ❤️ Yêu thích
                    </a>
                    <a href="#" class="block px-4 py-3 text-sm hover:bg-primary/20 transition-colors">
                        <span class="material-symbols-outlined text-sm align-middle mr-2">settings</span>
                        ⚙️ Cài đặt tài khoản
                    </a>
                    
                    <hr class="border-primary/30 my-2">
                    
                    <!-- Nút đăng xuất -->
                    <a href="#" class="block px-4 py-3 text-sm hover:bg-primary/20 transition-colors text-red-500" onclick="logout()">
                        <span class="material-symbols-outlined text-sm align-middle mr-2">logout</span>
                        🚪 Đăng xuất
                    </a>
                </div>
            `;
        }
        
        // Cập nhật mobile menu (thay đăng nhập/đăng ký thành thông tin user)
        if (mobileMenu) {
            const mobileNav = mobileMenu.querySelector('nav');
            if (mobileNav) {
                // Giữ nguyên các link chính, chỉ thay phần auth links
                const authLinks = mobileNav.querySelectorAll('hr, a[href*="dang-nhap"], a[href*="dang-ky"], a[href*="theo-doi-don-hang"]');
                authLinks.forEach(link => link.remove());
                
                // Thêm link đơn hàng và đăng xuất
                mobileNav.innerHTML += `
                    <hr class="border-primary/30 my-2">
                    <a class="text-sm font-medium uppercase tracking-[0.2em] hover:text-accent transition-colors" href="../theo-doi-don-hang/theo-doi-don-hang.html">
                        <span class="material-symbols-outlined text-sm align-middle mr-2">receipt</span>
                        Đơn hàng của tôi
                    </a>
                    <a class="text-sm font-medium uppercase tracking-[0.2em] hover:text-accent transition-colors text-red-500" href="#" onclick="logout()">
                        <span class="material-symbols-outlined text-sm align-middle mr-2">logout</span>
                        Đăng xuất
                    </a>
                `;
            }
        }
        
        // Kiểm tra pending checkout
        if (pendingCheckout) {
            pendingCheckout = false;
            window.location.href = '../thanh-toan/thanh-toan.html';
        }
    } else {
        // ===== CHƯA ĐĂNG NHẬP =====
        if (userIcon) userIcon.textContent = 'account_circle';
        
        if (userNameDisplay) {
            userNameDisplay.textContent = 'Đăng nhập';
            userNameDisplay.onclick = () => window.location.href = '../dang-nhap/dang-nhap.html';
            userNameDisplay.style.cursor = 'pointer';
        }
        
        // Ẩn dropdown
        if (userDropdown) {
            userDropdown.classList.add('hidden');
        }
        
        // Mobile menu đã có sẵn link đăng nhập/đăng ký trong HTML
        // Không cần cập nhật gì thêm
    }
};

// ============================================
// XỬ LÝ SỰ KIỆN CHO DROPDOWN
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Xử lý dropdown menu người dùng
    const userMenuButton = document.getElementById('userMenuButton');
    const userDropdown = document.getElementById('userDropdown');
    
    if (userMenuButton && userDropdown) {
        userMenuButton.addEventListener('click', (e) => {
            e.stopPropagation();
            if (currentUser) {
                userDropdown.classList.toggle('hidden');
            }
        });
        
        // Click ra ngoài để đóng dropdown
        document.addEventListener('click', (e) => {
            if (userDropdown && !userDropdown.classList.contains('hidden')) {
                if (!userMenuButton.contains(e.target) && !userDropdown.contains(e.target)) {
                    userDropdown.classList.add('hidden');
                }
            }
        });
    }
    
    // Xử lý mobile menu
    const menuButton = document.getElementById('menuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
});

// ============================================
// TIỆN ÍCH
// ============================================

/**
 * Ẩn/hiện mật khẩu
 */
window.togglePassword = (inputId) => {
    const input = document.getElementById(inputId);
    if (input) {
        const type = input.type === 'password' ? 'text' : 'password';
        input.type = type;
    }
};

/**
 * Kiểm tra định dạng email hợp lệ
 */
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// ============================================
// XỬ LÝ ĐĂNG NHẬP (trang dang-nhap.html)
// ============================================

window.handleLogin = (event) => {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    const remember = document.getElementById('rememberMe')?.checked || false;
    
    // Validation
    if (!email || !password) {
        showToast('❌ Vui lòng nhập email và mật khẩu', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('❌ Email không hợp lệ', 'error');
        return;
    }
    
    // Hiển thị loading
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> ĐANG XỬ LÝ...';
    
    // Giả lập API call
    setTimeout(() => {
        // Tạo user giả
        const user = {
            id: 1,
            name: 'Nguyễn Thị Hương',
            email: email,
            phone: '0987654321'
        };
        
        currentUser = user;
        
        // Lưu theo lựa chọn "Ghi nhớ"
        if (remember) {
            localStorage.setItem('elora_user', JSON.stringify(user));
        } else {
            sessionStorage.setItem('elora_user', JSON.stringify(user));
        }
        
        // Hợp nhất giỏ hàng
        mergeGuestCartWithUserCart();
        
        // Khôi phục nút
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        showToast('✅ Đăng nhập thành công!', 'success');
        
        // Kiểm tra có redirect sau login không
        const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
        if (redirectUrl) {
            sessionStorage.removeItem('redirectAfterLogin');
            window.location.href = redirectUrl;
        } else {
            // Chuyển về trang chủ sau 1 giây
            setTimeout(() => {
                window.location.href = '../trang-chu/trang-chu.html';
            }, 1000);
        }
    }, 1500);
};

// ============================================
// XỬ LÝ ĐĂNG KÝ (trang dang-ky.html)
// ============================================

window.handleRegister = (event) => {
    event.preventDefault();
    
    const name = document.getElementById('registerName')?.value;
    const email = document.getElementById('registerEmail')?.value;
    const phone = document.getElementById('registerPhone')?.value;
    const password = document.getElementById('registerPassword')?.value;
    const confirmPassword = document.getElementById('registerConfirmPassword')?.value;
    const terms = document.getElementById('terms')?.checked;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showToast('❌ Vui lòng điền đầy đủ thông tin', 'error');
        return;
    }
    
    if (!terms) {
        showToast('❌ Vui lòng đồng ý với điều khoản dịch vụ', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('❌ Email không hợp lệ', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showToast('❌ Mật khẩu xác nhận không khớp!', 'error');
        return;
    }
    
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
        showToast('❌ Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ và số!', 'error');
        return;
    }
    
    // Hiển thị loading
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> ĐANG XỬ LÝ...';
    
    // Giả lập API call
    setTimeout(() => {
        const user = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone
        };
        
        currentUser = user;
        localStorage.setItem('elora_user', JSON.stringify(user));
        
        // Hợp nhất giỏ hàng
        mergeGuestCartWithUserCart();
        
        // Khôi phục nút
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        
        showToast('✅ Đăng ký thành công!', 'success');
        
        // Chuyển về trang chủ sau 1 giây
        setTimeout(() => {
            window.location.href = '../trang-chu/trang-chu.html';
        }, 1000);
    }, 1500);
};

// ============================================
// XỬ LÝ ĐĂNG XUẤT
// ============================================

window.logout = () => {
    // Lưu giỏ hàng hiện tại vào guest cart
    if (currentUser) {
        const userCart = JSON.parse(localStorage.getItem(`elora_cart_${currentUser.id}`)) || [];
        localStorage.setItem('elora_cart_guest', JSON.stringify(userCart));
    }
    
    // Xóa thông tin user
    currentUser = null;
    localStorage.removeItem('elora_user');
    sessionStorage.removeItem('elora_user');
    
    // Cập nhật UI
    updateUIBasedOnAuth();
    
    // Cập nhật giỏ hàng
    const guestCart = JSON.parse(localStorage.getItem('elora_cart_guest')) || [];
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: guestCart }));
    
    showToast('✅ Đã đăng xuất thành công!', 'success');
    
    // Đóng dropdown
    const dropdown = document.getElementById('userDropdown');
    if (dropdown) dropdown.classList.add('hidden');
    
    // Reload trang nếu cần (để cập nhật mobile menu)
    // window.location.reload();
};

// ============================================
// XỬ LÝ NÚT THANH TOÁN
// ============================================

window.handleCheckout = () => {
    const cart = getCurrentCart();
    
    if (cart.length === 0) {
        showToast('❌ Giỏ hàng trống!', 'error');
        return;
    }
    
    if (!currentUser) {
        // Lưu URL hiện tại để sau login quay lại
        sessionStorage.setItem('redirectAfterLogin', window.location.href);
        window.location.href = '../dang-nhap/dang-nhap.html';
    } else {
        window.location.href = '../thanh-toan/thanh-toan.html';
    }
};

// ============================================
// XỬ LÝ GIỎ HÀNG
// ============================================

window.handleCartClick = () => {
    window.location.href = '../gio-hang/gio-hang.html';
};

// ============================================
// THÔNG BÁO (TOAST)
// ============================================

const showToast = (message, type = 'success') => {
    // Kiểm tra xem đã có toast container chưa
    let toastContainer = document.querySelector('.toast-container');
    
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container fixed bottom-5 right-5 z-50 flex flex-col gap-2';
        document.body.appendChild(toastContainer);
    }
    
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type} flex items-center gap-2 bg-white rounded-full px-4 py-3 shadow-lg border-l-4 ${type === 'success' ? 'border-green-500' : 'border-red-500'} animate-slideInRight`;
    toast.innerHTML = `
        <span class="material-symbols-outlined ${type === 'success' ? 'text-green-500' : 'text-red-500'}">${type === 'success' ? 'check_circle' : 'error'}</span>
        <span class="text-sm font-medium text-text-soft">${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
        if (toastContainer.children.length === 0) {
            toastContainer.remove();
        }
    }, 3000);
};

// ============================================
// CẬP NHẬT THÔNG BÁO GIỎ HÀNG
// ============================================

const updateCartNotification = () => {
    const cart = getCurrentCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const notification = document.getElementById('cartNotification');
    
    if (notification) {
        if (totalItems > 0) {
            notification.classList.add('active');
            notification.style.width = totalItems > 9 ? 'auto' : '8px';
            notification.style.height = totalItems > 9 ? 'auto' : '8px';
            notification.style.padding = totalItems > 9 ? '2px 6px' : '0';
            notification.textContent = totalItems > 99 ? '99+' : totalItems;
        } else {
            notification.classList.remove('active');
            notification.textContent = '';
        }
    }
};

// ============================================
// KHỞI TẠO KHI LOAD TRANG
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    loadUser();
    updateCartNotification();
    
    // Lắng nghe sự kiện cập nhật giỏ hàng
    window.addEventListener('cartUpdated', updateCartNotification);
});

// ============================================
// EXPORT CÁC HÀM TIỆN ÍCH
// ============================================

window.getCurrentCart = getCurrentCart;
window.updateCurrentCart = updateCurrentCart;
window.currentUser = () => currentUser;