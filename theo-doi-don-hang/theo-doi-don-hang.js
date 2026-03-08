// ===== ELORA - Theo Dõi Đơn Hàng JavaScript =====

// ============================================
// STATE
// ============================================
let orders = [];
let currentFilter = 'all';
let currentOrderToCancel = null;
let currentOrderToRate = null;

// ============================================
// UTILS
// ============================================
const formatCurrency = (price) => price.toLocaleString('vi-VN') + '₫';

const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
    });
};

/**
 * Chuẩn hoá order: đảm bảo luôn có field `orderNumber`
 * Vì trang thanh-toan.js lưu với key `id`, trang này dùng `orderNumber`
 */
const normalizeOrder = (order) => {
    if (!order.orderNumber && order.id) order.orderNumber = order.id;
    if (!order.id && order.orderNumber)  order.id = order.orderNumber;
    return order;
};

// ============================================
// MODAL HELPERS
// CSS dùng .active để hiện modal (opacity:1, visibility:visible)
// Phải xóa class `hidden` (Tailwind display:none) VÀ add class `active`
// ============================================
const showModal = (id) => {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('hidden'); // bỏ display:none của Tailwind
        // requestAnimationFrame để browser kịp render display trước khi add active
        requestAnimationFrame(() => {
            modal.classList.add('active'); // trigger CSS transition
        });
        document.body.style.overflow = 'hidden';
    }
};

const hideModal = (id) => {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
        // Đợi transition xong (300ms) rồi mới add hidden
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
        document.body.style.overflow = '';
    }
};

// ============================================
// LOAD DATA
// ============================================
const loadOrders = () => {
    try {
        const raw = JSON.parse(localStorage.getItem('elora_orders')) || [];
        orders = raw.map(normalizeOrder);
        if (orders.length === 0) addSampleOrders();
        return orders;
    } catch (e) {
        console.error('Lỗi load orders:', e);
        orders = [];
        return [];
    }
};

const addSampleOrders = () => {
    const now = Date.now();
    const sampleOrders = [
        {
            orderNumber: 'ELORA' + now.toString().slice(-8),
            date: new Date(now - 7 * 864e5).toISOString(),
            customer: {
                fullName: 'Nguyễn Thị Hương', phone: '0987654321',
                email: 'huong.nguyen@email.com', address: '123 Nguyễn Trãi, Q.1, TP.HCM'
            },
            items: [
                { id: 1, name: 'Tinh chất Thạch anh hồng', volume: '30ml', price: 1850000, quantity: 2,
                  image: 'https://via.placeholder.com/100x100/fce4ec/5d4037?text=Serum' },
                { id: 3, name: 'Sữa rửa mặt Velvet', volume: '100ml', price: 1350000, quantity: 1,
                  image: 'https://via.placeholder.com/100x100/fce4ec/5d4037?text=Cleanser' }
            ],
            subtotal: 5050000, discount: 500000, shippingFee: 30000, total: 4580000,
            paymentMethod: 'vnpay', shippingMethod: 'standard', status: 'delivered',
            timeline: [
                { status: 'pending',   time: new Date(now - 7 * 864e5).toISOString(), note: 'Đơn hàng đã được đặt' },
                { status: 'confirmed', time: new Date(now - 6 * 864e5).toISOString(), note: 'Đã xác nhận' },
                { status: 'shipping',  time: new Date(now - 5 * 864e5).toISOString(), note: 'Đang giao' },
                { status: 'delivered', time: new Date(now - 4 * 864e5).toISOString(), note: 'Giao thành công' }
            ]
        },
        {
            orderNumber: 'ELORA' + (now - 1000000).toString().slice(-8),
            date: new Date(now - 3 * 864e5).toISOString(),
            customer: {
                fullName: 'Trần Minh Anh', phone: '0978123456',
                email: 'minhanh@email.com', address: '456 Lê Lợi, Q.3, TP.HCM'
            },
            items: [
                { id: 5, name: 'Tinh dầu dưỡng Peony', volume: '50ml', price: 2050000, quantity: 1,
                  image: 'https://via.placeholder.com/100x100/fce4ec/5d4037?text=Oil' }
            ],
            subtotal: 2050000, discount: 0, shippingFee: 30000, total: 2080000,
            paymentMethod: 'cod', shippingMethod: 'standard', status: 'shipping',
            timeline: [
                { status: 'pending',   time: new Date(now - 3 * 864e5).toISOString(), note: 'Đặt hàng' },
                { status: 'confirmed', time: new Date(now - 2.5 * 864e5).toISOString(), note: 'Xác nhận' },
                { status: 'shipping',  time: new Date(now - 1 * 864e5).toISOString(), note: 'Đang giao' }
            ]
        },
        {
            orderNumber: 'ELORA' + (now - 2000000).toString().slice(-8),
            date: new Date(now - 1 * 864e5).toISOString(),
            customer: {
                fullName: 'Lê Thùy Dương', phone: '0966123456',
                email: 'thuyduong@email.com', address: '789 CMT8, Q.10, TP.HCM'
            },
            items: [
                { id: 7, name: 'Kem dưỡng Silk', volume: '50ml', price: 1700000, quantity: 2,
                  image: 'https://via.placeholder.com/100x100/fce4ec/5d4037?text=Cream' },
                { id: 9, name: 'Mặt nạ đất sét Hoa cúc', volume: '100ml', price: 650000, quantity: 1,
                  image: 'https://via.placeholder.com/100x100/fce4ec/5d4037?text=Mask' }
            ],
            subtotal: 4050000, discount: 200000, shippingFee: 0, total: 3850000,
            paymentMethod: 'vnpay', shippingMethod: 'standard', status: 'pending',
            timeline: [
                { status: 'pending',   time: new Date(now - 1 * 864e5).toISOString(), note: 'Đặt hàng' },
                { status: 'confirmed', time: new Date(now - 0.5 * 864e5).toISOString(), note: 'Xác nhận' }
            ]
        }
    ];

    // Gán id = orderNumber để thống nhất
    sampleOrders.forEach(o => { o.id = o.orderNumber; });
    localStorage.setItem('elora_orders', JSON.stringify(sampleOrders));
    orders = sampleOrders;
};

// ============================================
// STATUS CONFIG
// ============================================
const getStatusInfo = (status) => {
    return {
        pending:   { dotColor: '#eab308', text: 'Chờ xác nhận',  icon: 'pending',        cls: 'pending'   },
        confirmed: { dotColor: '#3b82f6', text: 'Đã xác nhận',   icon: 'check_circle',   cls: 'confirmed' },
        shipping:  { dotColor: '#a855f7', text: 'Đang giao hàng',icon: 'local_shipping', cls: 'shipping'  },
        delivered: { dotColor: '#22c55e', text: 'Đã giao hàng',  icon: 'check_circle',   cls: 'delivered' },
        cancelled: { dotColor: '#ef4444', text: 'Đã hủy',        icon: 'cancel',         cls: 'cancelled' },
    }[status] || { dotColor: '#eab308', text: 'Chờ xác nhận', icon: 'pending', cls: 'pending' };
};

// ============================================
// RENDER
// ============================================
const filterOrders = () =>
    currentFilter === 'all' ? orders : orders.filter(o => o.status === currentFilter);

const renderOrders = () => {
    const container   = document.getElementById('ordersContainer');
    const emptyState  = document.getElementById('emptyState');
    const loadingState= document.getElementById('loadingState');
    if (!container) return;

    loadingState.classList.add('hidden');

    const filtered = filterOrders();
    if (!filtered.length) {
        container.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    container.innerHTML = filtered.map(order => {
        const si = getStatusInfo(order.status);
        return `
        <div class="order-card" data-order-number="${order.orderNumber}">
            <div class="order-header" onclick="toggleOrderDetails('${order.orderNumber}')">
                <div class="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <div class="flex items-center gap-3 mb-2">
                            <span class="material-symbols-outlined text-accent">receipt</span>
                            <span class="font-display text-lg">${order.orderNumber}</span>
                        </div>
                        <div class="flex items-center gap-4 text-sm text-text-soft/60">
                            <span>${formatDate(order.date)}</span>
                            <span>•</span>
                            <span>${order.items.length} sản phẩm</span>
                        </div>
                    </div>
                    <div class="flex items-center gap-4">
                        <span class="status-badge ${si.cls}" style="display:inline-flex;align-items:center;gap:.4rem;">
                            <span style="display:inline-block;width:.5rem;height:.5rem;border-radius:50%;background:${si.dotColor};"></span>
                            ${si.text}
                        </span>
                        <span class="material-symbols-outlined text-accent transition-transform duration-300" id="arrow-${order.orderNumber}">expand_more</span>
                    </div>
                </div>
            </div>

            <div class="order-content hidden" id="content-${order.orderNumber}">
                <!-- Sản phẩm -->
                <div class="space-y-4">
                    <h4 class="font-display text-lg">Sản phẩm đã đặt</h4>
                    ${order.items.map(item => `
                        <div class="order-product-item">
                            <div class="order-product-image">
                                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100x100/fce4ec/5d4037?text=SP'">
                            </div>
                            <div class="order-product-details">
                                <div class="order-product-name">${item.name}</div>
                                <div class="order-product-meta">${item.volume || '30ml'} x ${item.quantity}</div>
                                <div class="order-product-price">${formatCurrency(item.price * item.quantity)}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- Tổng tiền -->
                <div class="mt-6 p-4 bg-primary/10 rounded-xl">
                    <div class="space-y-2">
                        <div class="flex justify-between text-sm">
                            <span class="text-text-soft/60">Tạm tính:</span>
                            <span>${formatCurrency(order.subtotal)}</span>
                        </div>
                        ${order.discount > 0 ? `
                        <div class="flex justify-between text-sm">
                            <span class="text-text-soft/60">Giảm giá:</span>
                            <span class="text-accent">-${formatCurrency(order.discount)}</span>
                        </div>` : ''}
                        <div class="flex justify-between text-sm">
                            <span class="text-text-soft/60">Phí vận chuyển:</span>
                            <span>${order.shippingFee === 0 ? 'Miễn phí' : formatCurrency(order.shippingFee)}</span>
                        </div>
                        <div class="flex justify-between font-display text-lg pt-2 border-t border-primary/30">
                            <span>Tổng cộng:</span>
                            <span class="text-accent">${formatCurrency(order.total)}</span>
                        </div>
                    </div>
                </div>

                <!-- Thông tin khách hàng -->
                <div class="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span class="text-text-soft/60 block mb-1">Người nhận</span>
                        <span class="font-medium">${order.customer.fullName}</span>
                    </div>
                    <div>
                        <span class="text-text-soft/60 block mb-1">Số điện thoại</span>
                        <span class="font-medium">${order.customer.phone}</span>
                    </div>
                    <div class="col-span-2">
                        <span class="text-text-soft/60 block mb-1">Địa chỉ</span>
                        <span class="font-medium">${order.customer.address}</span>
                    </div>
                </div>

                <!-- Timeline -->
                ${order.timeline ? `
                <div class="order-timeline">
                    <h4 class="font-display text-lg mb-4">Lịch trình đơn hàng</h4>
                    ${order.timeline.map(event => `
                        <div class="timeline-item">
                            <div class="timeline-dot ${event.status === order.status ? 'completed' : ''}">
                                ${event.status === order.status ? '<span class="material-symbols-outlined">check</span>' : ''}
                            </div>
                            <div class="timeline-content">
                                <div class="timeline-title">${getStatusInfo(event.status).text}</div>
                                <div class="timeline-time">${formatDate(event.time)}</div>
                                ${event.note ? `<div class="timeline-note">${event.note}</div>` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>` : ''}

                <!-- Buttons -->
                <div class="flex flex-wrap gap-3 mt-6">
                    <button class="action-btn action-btn-secondary" onclick="viewOrderDetail('${order.orderNumber}')">
                        <span class="material-symbols-outlined">visibility</span>
                        Xem chi tiết
                    </button>
                    <button class="action-btn action-btn-primary" onclick="viewElectronicInvoice('${order.orderNumber}')">
                        <span class="material-symbols-outlined">receipt_long</span>
                        Hóa đơn điện tử
                    </button>
                    ${order.status === 'pending' ? `
                    <button class="action-btn action-btn-danger" onclick="openCancelModal('${order.orderNumber}')">
                        <span class="material-symbols-outlined">cancel</span>
                        Hủy đơn hàng
                    </button>` : ''}
                    ${order.status === 'delivered' ? `
                    <button class="action-btn action-btn-primary" onclick="openRateModal('${order.orderNumber}')">
                        <span class="material-symbols-outlined">star</span>
                        Đánh giá
                    </button>` : ''}
                    <button class="action-btn action-btn-secondary" onclick="reorder('${order.orderNumber}')">
                        <span class="material-symbols-outlined">repeat</span>
                        Mua lại
                    </button>
                </div>
            </div>
        </div>`;
    }).join('');
};

// ============================================
// TOGGLE ORDER DETAILS
// ============================================
window.toggleOrderDetails = (orderNumber) => {
    const content = document.getElementById(`content-${orderNumber}`);
    const arrow   = document.getElementById(`arrow-${orderNumber}`);
    if (!content) return;
    content.classList.toggle('hidden');
    if (arrow) arrow.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
};

// ============================================
// HÓA ĐƠN ĐIỆN TỬ
// ============================================

/**
 * Tìm order theo orderNumber hoặc id (tương thích cả 2 trang)
 */
const findOrder = (orderNumber) =>
    orders.find(o => o.orderNumber === orderNumber || o.id === orderNumber);

window.viewElectronicInvoice = (orderNumber) => {
    const order = findOrder(orderNumber);
    if (!order) {
        showToast('Không tìm thấy thông tin đơn hàng!', 'error');
        return;
    }
    showElectronicInvoice(order);
};

const showElectronicInvoice = (order) => {
    const content = document.getElementById('invoiceContent');
    if (!content) { showToast('Lỗi hiển thị hóa đơn!', 'error'); return; }

    const paymentLabel  = { cod: 'COD - Thanh toán khi nhận hàng', bank: 'Chuyển khoản ngân hàng', momo: 'Ví MoMo', vnpay: 'VNPAY' };
    const shippingLabel = { standard: 'Giao hàng tiêu chuẩn', express: 'Giao hàng nhanh', pickup: 'Nhận tại cửa hàng' };

    content.innerHTML = `
        <div id="electronicInvoice" style="position:relative;padding:2.5rem;font-family:'Montserrat',sans-serif;background:#fff;">
            <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-15deg);opacity:.04;font-size:100px;font-family:'Great Vibes',cursive;color:#f8bbd0;white-space:nowrap;pointer-events:none;">ELORA</div>

            <div style="text-align:center;border-bottom:2px solid #fce4ec;padding-bottom:1.5rem;margin-bottom:1.5rem;">
                <div style="display:flex;align-items:center;justify-content:center;gap:.5rem;margin-bottom:.5rem;">
                    <span class="material-symbols-outlined" style="color:#c4837a;font-size:2rem;">local_florist</span>
                    <span style="font-family:'Cormorant Garamond',serif;font-size:2rem;letter-spacing:.15em;">ELORA</span>
                </div>
                <p style="font-size:.75rem;color:#aaa;letter-spacing:.1em;text-transform:uppercase;">Đơn vị phân phối mỹ phẩm chính hãng</p>
                <h2 style="font-size:1.1rem;color:#c4837a;margin-top:.75rem;letter-spacing:.1em;">HÓA ĐƠN ĐIỆN TỬ</h2>
                <p style="font-size:.875rem;color:#5d4037;margin-top:.25rem;">Mã đơn: <strong>${order.orderNumber}</strong></p>
                <p style="font-size:.75rem;color:#aaa;">${formatDate(order.date)}</p>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;background:#fcf2f5;border-radius:.75rem;padding:1rem;margin-bottom:1.5rem;font-size:.875rem;">
                <div>
                    <p style="color:#c4837a;font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;margin-bottom:.5rem;">Người nhận</p>
                    <p><strong>${order.customer.fullName}</strong></p>
                    <p style="color:#666;">${order.customer.phone}</p>
                    ${order.customer.email ? `<p style="color:#666;">${order.customer.email}</p>` : ''}
                    <p style="color:#666;">${order.customer.address}</p>
                </div>
                <div>
                    <p style="color:#c4837a;font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;margin-bottom:.5rem;">Thanh toán & Vận chuyển</p>
                    <p style="font-size:.8rem;">${paymentLabel[order.paymentMethod] || order.paymentMethod}</p>
                    <p style="font-size:.8rem;color:#666;margin-top:.25rem;">${shippingLabel[order.shippingMethod] || order.shippingMethod}</p>
                </div>
            </div>

            <table style="width:100%;border-collapse:collapse;font-size:.875rem;margin-bottom:1.5rem;">
                <thead>
                    <tr style="border-bottom:2px solid #fce4ec;">
                        <th style="text-align:left;padding:.75rem 0;color:#c4837a;font-size:.7rem;text-transform:uppercase;letter-spacing:.1em;font-weight:500;">Sản phẩm</th>
                        <th style="text-align:center;padding:.75rem 0;color:#c4837a;font-size:.7rem;text-transform:uppercase;font-weight:500;">SL</th>
                        <th style="text-align:right;padding:.75rem 0;color:#c4837a;font-size:.7rem;text-transform:uppercase;font-weight:500;">Đơn giá</th>
                        <th style="text-align:right;padding:.75rem 0;color:#c4837a;font-size:.7rem;text-transform:uppercase;font-weight:500;">Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    ${order.items.map(item => `
                        <tr style="border-bottom:1px solid #fce4ec;">
                            <td style="padding:.75rem 0;"><strong>${item.name}</strong><br><small style="color:#aaa;">${item.volume || '30ml'}</small></td>
                            <td style="text-align:center;padding:.75rem 0;">${item.quantity}</td>
                            <td style="text-align:right;padding:.75rem 0;">${formatCurrency(item.price)}</td>
                            <td style="text-align:right;padding:.75rem 0;font-weight:600;">${formatCurrency(item.price * item.quantity)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            <div style="display:flex;justify-content:flex-end;margin-bottom:1.5rem;">
                <div style="width:16rem;font-size:.875rem;">
                    <div style="display:flex;justify-content:space-between;padding:.375rem 0;color:#666;">
                        <span>Tạm tính</span><span>${formatCurrency(order.subtotal)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;padding:.375rem 0;color:#666;">
                        <span>Phí vận chuyển</span><span>${order.shippingFee === 0 ? 'Miễn phí' : formatCurrency(order.shippingFee)}</span>
                    </div>
                    ${order.discount > 0 ? `<div style="display:flex;justify-content:space-between;padding:.375rem 0;color:#c4837a;"><span>Giảm giá</span><span>-${formatCurrency(order.discount)}</span></div>` : ''}
                    <div style="display:flex;justify-content:space-between;padding:.75rem 0;border-top:2px solid #fce4ec;font-family:'Cormorant Garamond',serif;font-size:1.1rem;">
                        <span>Tổng cộng</span>
                        <span style="color:#c4837a;font-weight:700;">${formatCurrency(order.total)}</span>
                    </div>
                </div>
            </div>

            <div style="text-align:center;border-top:1px solid #fce4ec;padding-top:1.5rem;">
                <p style="font-family:'Great Vibes',cursive;font-size:1.5rem;color:#c4837a;">Cảm ơn quý khách!</p>
                <p style="font-size:.8rem;color:#999;margin-top:.5rem;line-height:1.6;">
                    <strong>${order.customer.fullName}</strong> thân mến, cảm ơn bạn đã tin yêu ELORA. Chúc bạn luôn tỏa sáng! ✿
                </p>
                <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:1rem;margin-top:1rem;font-size:.75rem;color:#bbb;">
                    <span>🌐 www.elora.vn</span>
                    <span>✉ hello@elora.vn</span>
                    <span>📍 123 Văn Quán, Hà Đông, Hà Nội</span>
                </div>
            </div>
        </div>

        <!-- Nút chức năng (không in) -->
        <div style="display:flex;gap:.75rem;padding:1rem 2rem 1.5rem;justify-content:center;">
            <button onclick="downloadInvoicePDF()"
                style="background:#f5f5f5;color:#555;border:none;border-radius:2rem;padding:.75rem 1.5rem;cursor:pointer;display:flex;align-items:center;gap:.5rem;font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;font-family:inherit;">
                <span class="material-symbols-outlined" style="font-size:1rem;">download</span> Tải PDF
            </button>
            <button onclick="printInvoice()"
                style="background:#f5f5f5;color:#555;border:none;border-radius:2rem;padding:.75rem 1.5rem;cursor:pointer;display:flex;align-items:center;gap:.5rem;font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;font-family:inherit;">
                <span class="material-symbols-outlined" style="font-size:1rem;">print</span> In
            </button>
            <button onclick="closeInvoiceModal()"
                style="background:#c4837a;color:#fff;border:none;border-radius:2rem;padding:.75rem 1.5rem;cursor:pointer;display:flex;align-items:center;gap:.5rem;font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;font-family:inherit;">
                <span class="material-symbols-outlined" style="font-size:1rem;">close</span> Đóng
            </button>
        </div>
    `;

    showModal('invoiceModal');
};

window.closeInvoiceModal = () => hideModal('invoiceModal');

window.downloadInvoicePDF = async () => {
    const element = document.getElementById('electronicInvoice');
    if (!element) return;

    if (typeof html2canvas === 'undefined' || typeof window.jspdf === 'undefined') {
        showToast('Thư viện PDF chưa tải xong, thử lại!', 'error');
        return;
    }

    showToast('Đang tạo PDF...', 'success');
    try {
        const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'px', format: [canvas.width * 0.75, canvas.height * 0.75] });
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, canvas.width * 0.75, canvas.height * 0.75);
        pdf.save(`ELORA_HoaDon_${Date.now()}.pdf`);
        showToast('Tải PDF thành công!', 'success');
    } catch (err) {
        console.error(err);
        showToast('Có lỗi khi tạo PDF!', 'error');
    }
};

window.printInvoice = () => {
    const element = document.getElementById('electronicInvoice');
    if (!element) return;
    const win = window.open('', '_blank');
    win.document.write(`<!DOCTYPE html><html><head>
        <meta charset="UTF-8"><title>ELORA - Hóa đơn</title>
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600&family=Great+Vibes&display=swap" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet">
        <style>body{margin:20px;background:#fff;font-family:'Montserrat',sans-serif;}</style>
    </head><body>${element.outerHTML}
        <script>window.onload=()=>{setTimeout(()=>{window.print();window.onafterprint=()=>window.close();},500);}<\/script>
    </body></html>`);
    win.document.close();
};

// ============================================
// XEM CHI TIẾT ĐƠN HÀNG
// ============================================
window.viewOrderDetail = (orderNumber) => {
    const order = findOrder(orderNumber);
    if (!order) return;

    const si = getStatusInfo(order.status);
    document.getElementById('orderDetailContent').innerHTML = `
        <div style="padding:2rem;font-family:'Montserrat',sans-serif;">
            <div style="text-align:center;border-bottom:2px solid #fce4ec;padding-bottom:1.5rem;margin-bottom:1.5rem;">
                <div style="display:flex;align-items:center;justify-content:center;gap:.5rem;margin-bottom:.5rem;">
                    <span class="material-symbols-outlined" style="color:#c4837a;font-size:2rem;">local_florist</span>
                    <span style="font-family:'Cormorant Garamond',serif;font-size:2rem;letter-spacing:.15em;">ELORA</span>
                </div>
                <h2 style="font-size:1rem;color:#c4837a;letter-spacing:.1em;text-transform:uppercase;">Chi tiết đơn hàng</h2>
                <p style="font-size:.875rem;color:#5d4037;margin-top:.25rem;">Mã đơn: <strong>${order.orderNumber}</strong></p>
                <p style="font-size:.75rem;color:#aaa;">${formatDate(order.date)}</p>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;background:#fcf2f5;border-radius:.75rem;padding:1rem;margin-bottom:1.5rem;font-size:.875rem;">
                <div>
                    <p style="color:#c4837a;font-size:.7rem;text-transform:uppercase;margin-bottom:.4rem;">Người nhận</p>
                    <p><strong>${order.customer.fullName}</strong></p>
                    <p style="color:#666;">${order.customer.phone}</p>
                    <p style="color:#666;">${order.customer.address}</p>
                </div>
                <div>
                    <p style="color:#c4837a;font-size:.7rem;text-transform:uppercase;margin-bottom:.4rem;">Trạng thái</p>
                    <span style="display:inline-flex;align-items:center;gap:.4rem;font-size:.8rem;">
                        <span style="width:.5rem;height:.5rem;border-radius:50%;background:${si.dotColor};display:inline-block;"></span>
                        ${si.text}
                    </span>
                    <p style="color:#c4837a;font-size:.7rem;text-transform:uppercase;margin-top:.75rem;margin-bottom:.4rem;">Thanh toán</p>
                    <p style="font-size:.8rem;">${order.paymentMethod === 'cod' ? 'COD' : order.paymentMethod?.toUpperCase()}</p>
                </div>
            </div>

            <table style="width:100%;border-collapse:collapse;font-size:.875rem;">
                <thead><tr style="border-bottom:2px solid #fce4ec;">
                    <th style="text-align:left;padding:.75rem 0;color:#c4837a;font-size:.7rem;text-transform:uppercase;font-weight:500;">Sản phẩm</th>
                    <th style="text-align:center;padding:.75rem 0;color:#c4837a;font-size:.7rem;font-weight:500;">SL</th>
                    <th style="text-align:right;padding:.75rem 0;color:#c4837a;font-size:.7rem;font-weight:500;">Thành tiền</th>
                </tr></thead>
                <tbody>
                    ${order.items.map(item => `
                        <tr style="border-bottom:1px solid #fce4ec;">
                            <td style="padding:.75rem 0;"><strong>${item.name}</strong><br><small style="color:#aaa;">${item.volume || '30ml'}</small></td>
                            <td style="text-align:center;padding:.75rem 0;">${item.quantity}</td>
                            <td style="text-align:right;padding:.75rem 0;font-weight:600;">${formatCurrency(item.price * item.quantity)}</td>
                        </tr>`).join('')}
                </tbody>
            </table>

            <div style="text-align:right;margin-top:1rem;font-family:'Cormorant Garamond',serif;font-size:1.1rem;">
                Tổng: <span style="color:#c4837a;font-weight:700;">${formatCurrency(order.total)}</span>
            </div>

            <div style="margin-top:1.5rem;text-align:center;">
                <button onclick="closeOrderDetailModal()"
                    style="background:#c4837a;color:#fff;border:none;border-radius:2rem;padding:.75rem 2rem;cursor:pointer;font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;font-family:inherit;">
                    Đóng
                </button>
            </div>
        </div>
    `;

    showModal('orderDetailModal');
};

window.closeOrderDetailModal = () => hideModal('orderDetailModal');

// ============================================
// HỦY ĐƠN HÀNG
// ============================================
window.openCancelModal = (orderNumber) => {
    const order = findOrder(orderNumber);
    if (!order) return;
    currentOrderToCancel = orderNumber;
    document.getElementById('cancelOrderInfo').textContent = `${orderNumber} — ${formatCurrency(order.total)}`;
    showModal('cancelOrderModal');
};

window.closeCancelModal = () => {
    hideModal('cancelOrderModal');
    currentOrderToCancel = null;
};

document.getElementById('confirmCancelBtn')?.addEventListener('click', () => {
    if (!currentOrderToCancel) return;
    const idx = orders.findIndex(o => o.orderNumber === currentOrderToCancel || o.id === currentOrderToCancel);
    if (idx !== -1) {
        orders[idx].status = 'cancelled';
        orders[idx].timeline = orders[idx].timeline || [];
        orders[idx].timeline.push({ status: 'cancelled', time: new Date().toISOString(), note: 'Đơn hàng đã được hủy' });
        localStorage.setItem('elora_orders', JSON.stringify(orders));
        renderOrders();
        showToast('Đã hủy đơn hàng thành công', 'success');
    }
    closeCancelModal();
});

// ============================================
// ĐÁNH GIÁ
// ============================================
window.openRateModal = (orderNumber) => {
    const order = findOrder(orderNumber);
    if (!order) return;
    currentOrderToRate = orderNumber;

    document.getElementById('rateOrderContent').innerHTML = `
        <div class="text-center">
            <p class="text-text-soft/60 mb-6">Đánh giá sản phẩm trong đơn hàng</p>
            ${order.items.map((item, index) => `
                <div style="border-top:1px solid #fce4ec;padding-top:1rem;margin-top:1rem;">
                    <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.75rem;">
                        <img src="${item.image}" alt="${item.name}" style="width:3rem;height:3rem;border-radius:.5rem;object-fit:cover;" onerror="this.src='https://via.placeholder.com/48x48/fce4ec/5d4037?text=SP'">
                        <div style="text-align:left;">
                            <div style="font-weight:500;font-size:.875rem;">${item.name}</div>
                            <div style="font-size:.75rem;color:#aaa;">${item.volume || '30ml'}</div>
                        </div>
                    </div>
                    <div class="rating-stars" id="rating-${index}" style="display:flex;justify-content:center;gap:.25rem;margin-bottom:.5rem;">
                        ${[1,2,3,4,5].map(star => `
                            <span class="rating-star material-symbols-outlined"
                                  onmouseover="hoverStar(${index},${star})"
                                  onmouseout="resetStar(${index})"
                                  onclick="setRating(${index},${star})">star</span>
                        `).join('')}
                    </div>
                    <textarea style="width:100%;padding:.75rem;border:1px solid #fce4ec;border-radius:.75rem;font-size:.875rem;font-family:inherit;resize:none;" rows="2" placeholder="Nhận xét..."></textarea>
                </div>
            `).join('')}
            <div style="display:flex;gap:.75rem;margin-top:1.5rem;">
                <button onclick="closeRateModal()" style="flex:1;border:1px solid rgba(196,131,122,.3);background:transparent;border-radius:2rem;padding:.75rem;cursor:pointer;font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;font-family:inherit;">Đóng</button>
                <button onclick="submitRating()" style="flex:1;background:#c4837a;color:#fff;border:none;border-radius:2rem;padding:.75rem;cursor:pointer;font-size:.75rem;letter-spacing:.1em;text-transform:uppercase;font-family:inherit;">Gửi đánh giá</button>
            </div>
        </div>
    `;

    showModal('rateOrderModal');
};

window.closeRateModal  = () => { hideModal('rateOrderModal'); currentOrderToRate = null; };
window.submitRating    = () => { closeRateModal(); showToast('Cảm ơn bạn đã đánh giá!', 'success'); };

window.hoverStar = (index, star) => {
    document.querySelectorAll(`#rating-${index} .rating-star`).forEach((s, i) => {
        s.style.color = i < star ? '#c4837a' : '#ccc';
    });
};
window.resetStar = (index) => {
    document.querySelectorAll(`#rating-${index} .rating-star`).forEach(s => { s.style.color = ''; });
};
window.setRating = (index, star) => {
    document.querySelectorAll(`#rating-${index} .rating-star`).forEach((s, i) => {
        s.style.color = i < star ? '#c4837a' : '#ccc';
        s.setAttribute('data-selected', i < star ? 'true' : 'false');
    });
};

// ============================================
// MUA LẠI
// ============================================
window.reorder = (orderNumber) => {
    const order = findOrder(orderNumber);
    if (!order) return;

    const currentUser = (typeof window.currentUser === 'function') ? window.currentUser() : null;
    const cartKey = currentUser ? `elora_cart_${currentUser.id}` : 'elora_cart_guest';
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];

    order.items.forEach(item => {
        const existing = cart.find(i => i.id === item.id && i.volume === item.volume);
        if (existing) existing.quantity += item.quantity;
        else cart.push({ ...item });
    });

    localStorage.setItem(cartKey, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
    showToast('Đã thêm vào giỏ hàng', 'success');
    setTimeout(() => { window.location.href = '../gio-hang/gio-hang.html'; }, 1000);
};

// ============================================
// FILTER TABS
// ============================================
document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentFilter = tab.dataset.filter;
        renderOrders();
    });
});

// ============================================
// TOAST
// ============================================
const showToast = (message, type = 'success') => {
    document.querySelectorAll('.elora-toast').forEach(t => t.remove());

    const cfg = {
        success: { bg: '#f0fdf4', border: '#86efac', color: '#166534', icon: 'check_circle' },
        error:   { bg: '#fef2f2', border: '#fca5a5', color: '#991b1b', icon: 'error' },
        info:    { bg: '#eff6ff', border: '#93c5fd', color: '#1e40af', icon: 'info' },
    }[type] || { bg: '#f0fdf4', border: '#86efac', color: '#166534', icon: 'check_circle' };

    const toast = document.createElement('div');
    toast.className = 'elora-toast';
    toast.style.cssText = `
        position:fixed;top:5.5rem;right:1.5rem;z-index:9999;
        display:flex;align-items:center;gap:.75rem;padding:.875rem 1.25rem;
        border-radius:1rem;background:${cfg.bg};border:1px solid ${cfg.border};color:${cfg.color};
        box-shadow:0 8px 24px rgba(0,0,0,.1);
        transform:translateX(120%);transition:transform .4s cubic-bezier(.34,1.56,.64,1);
        font-family:'Montserrat',sans-serif;font-size:.875rem;font-weight:500;max-width:300px;
    `;
    toast.innerHTML = `<span class="material-symbols-outlined" style="font-size:1.25rem;flex-shrink:0;">${cfg.icon}</span><span>${message}</span>`;
    document.body.appendChild(toast);

    requestAnimationFrame(() => { toast.style.transform = 'translateX(0)'; });
    setTimeout(() => {
        toast.style.transform = 'translateX(120%)';
        setTimeout(() => toast.remove(), 400);
    }, 3200);
};

// ============================================
// CART NOTIFICATION
// ============================================
const updateCartNotification = () => {
    const currentUser = (typeof window.currentUser === 'function') ? window.currentUser() : null;
    const cartKey = currentUser ? `elora_cart_${currentUser.id}` : 'elora_cart_guest';
    const cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    const total = cart.reduce((s, i) => s + (i.quantity || 1), 0);
    const el = document.getElementById('cartNotification');
    if (el) {
        el.style.display = total > 0 ? '' : 'none';
        if (total > 0) el.textContent = total > 99 ? '99+' : total;
    }
};

window.handleCartClick = () => { window.location.href = '../gio-hang/gio-hang.html'; };
window.addEventListener('cartUpdated', updateCartNotification);

// ============================================
// MOBILE MENU
// ============================================
document.getElementById('menuButton')?.addEventListener('click', () => {
    const menu = document.getElementById('mobileMenu');
    menu?.classList.toggle('hidden');
});

// Close modal khi click overlay
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        setTimeout(() => e.target.classList.add('hidden'), 300);
        document.body.style.overflow = '';
    }
});

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('loadingState')?.classList.remove('hidden');
    setTimeout(() => {
        loadOrders();
        renderOrders();
        updateCartNotification();
    }, 500);
});