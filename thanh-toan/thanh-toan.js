

/**
 * thanh-toan.js - ELORA Payment Page
 * Handles: cart loading, shipping/payment selection, order processing, invoice PDF
 */

// STATE

let state = {
  cartItems: [],
  shippingInfo: {},
  selectedShipping: { method: 'standard', price: 30000 },
  selectedPayment: 'cod',
  discountAmount: 0,
  orderData: null,
};

// ═══════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  loadCartItems();
  loadShippingInfo();
  updateOrderSummary();
  initMobileMenu();
  initNewsletterForm();
});

// ═══════════════════════════════════════════════════════
// CART
// ═══════════════════════════════════════════════════════
function loadCartItems() {
  try {
    const raw = localStorage.getItem('eloraCart') || localStorage.getItem('cart');
    state.cartItems = raw ? JSON.parse(raw) : getMockCart();
  } catch {
    state.cartItems = getMockCart();
  }

  if (!state.cartItems.length) {
    // Redirect if empty cart
    // window.location.href = '../gio-hang/gio-hang.html';
    state.cartItems = getMockCart(); // fallback for demo
  }

  renderProductList();
  updateOrderSummary();
}

function getMockCart() {
  return [
    {
      id: 1,
      name: 'Kem dưỡng ẩm Rose Petal',
      brand: 'ELORA',
      price: 450000,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=100&q=80',
    },
    {
      id: 2,
      name: 'Serum vitamin C sáng da',
      brand: 'ELORA',
      price: 680000,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=100&q=80',
    },
  ];
}

function renderProductList() {
  const container = document.getElementById('productList');
  if (!container) return;

  container.innerHTML = state.cartItems.map(item => `
    <div class="flex items-center gap-3">
      <div class="relative flex-shrink-0">
        <img src="${item.image || 'https://via.placeholder.com/64'}" 
             alt="${item.name}"
             class="w-16 h-16 rounded-xl object-cover border border-primary/20"
             onerror="this.src='https://via.placeholder.com/64x64?text=SP'">
        <span class="absolute -top-2 -right-2 w-5 h-5 bg-accent text-white text-[10px] rounded-full flex items-center justify-center font-medium">
          ${item.quantity}
        </span>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium truncate">${item.name}</p>
        <p class="text-xs text-text-soft/50">${item.brand || 'ELORA'}</p>
      </div>
      <div class="text-sm font-medium text-accent flex-shrink-0">
        ${formatCurrency(item.price * item.quantity)}
      </div>
    </div>
  `).join('');
}

// ═══════════════════════════════════════════════════════
// SHIPPING INFO SUMMARY
// ═══════════════════════════════════════════════════════
function loadShippingInfo() {
  try {
    const raw = localStorage.getItem('eloraShipping') || localStorage.getItem('shippingInfo') || localStorage.getItem('checkoutInfo');
    state.shippingInfo = raw ? JSON.parse(raw) : {};
  } catch {
    state.shippingInfo = {};
  }

  renderShippingSummary();
}

function renderShippingSummary() {
  const el = document.getElementById('shippingSummary');
  if (!el) return;

  const { fullName, phone, address, city } = state.shippingInfo;

  if (fullName && phone) {
    el.textContent = `${fullName} · ${phone}${address ? ' · ' + address : ''}${city ? ', ' + city : ''}`;
  } else {
    el.innerHTML = `<span class="text-accent">Chưa có thông tin — </span><a href="../checkout/checkout.html" class="text-accent underline">Điền ngay</a>`;
  }
}

// ═══════════════════════════════════════════════════════
// ORDER SUMMARY CALCULATIONS
// ═══════════════════════════════════════════════════════
function getSubtotal() {
  return state.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getTotal() {
  return getSubtotal() + state.selectedShipping.price - state.discountAmount;
}

function updateOrderSummary() {
  const subtotal = getSubtotal();
  const total = getTotal();

  setElText('subtotal', formatCurrency(subtotal));
  setElText('shippingFee', state.selectedShipping.price === 0 ? 'Miễn phí' : formatCurrency(state.selectedShipping.price));
  setElText('discount', `-${formatCurrency(state.discountAmount)}`);
  setElText('totalAmount', formatCurrency(total));

  const discountRow = document.getElementById('discountRow');
  if (discountRow) {
    discountRow.style.display = state.discountAmount > 0 ? 'flex' : 'none';
  }
}

// ═══════════════════════════════════════════════════════
// SHIPPING METHOD SELECTION
// ═══════════════════════════════════════════════════════
function selectShippingMethod(method) {
  const methods = document.querySelectorAll('.shipping-method');

  methods.forEach(el => {
    const isSelected = el.dataset.method === method;
    const check = el.querySelector('.shipping-check');
    const checkIcon = check?.querySelector('.material-symbols-outlined');

    // Toggle active state
    el.classList.toggle('active', isSelected);
    el.style.borderColor = isSelected ? 'var(--color-accent, #c4837a)' : 'rgba(196,131,122,0.2)';
    el.style.background = isSelected ? 'rgba(196,131,122,0.05)' : '';

    if (check) {
      check.style.background = isSelected ? 'var(--color-accent, #c4837a)' : '';
      check.style.borderColor = isSelected ? 'var(--color-accent, #c4837a)' : 'rgba(196,131,122,0.3)';
    }
    if (checkIcon) {
      checkIcon.classList.toggle('hidden', !isSelected);
    }
  });

  // Update state
  const selectedEl = document.querySelector(`.shipping-method[data-method="${method}"]`);
  state.selectedShipping = {
    method,
    price: parseInt(selectedEl?.dataset.price || 30000),
  };

  updateOrderSummary();
}

// ═══════════════════════════════════════════════════════
// PAYMENT METHOD SELECTION
// ═══════════════════════════════════════════════════════
function selectPaymentMethod(method) {
  const methods = document.querySelectorAll('.payment-method');

  methods.forEach(el => {
    const isSelected = el.dataset.method === method;
    const check = el.querySelector('.payment-check');
    const checkIcon = check?.querySelector('.material-symbols-outlined');

    el.classList.toggle('active', isSelected);
    el.style.borderColor = isSelected ? 'var(--color-accent, #c4837a)' : 'rgba(196,131,122,0.2)';
    el.style.background = isSelected ? 'rgba(196,131,122,0.05)' : '';

    if (check) {
      check.style.background = isSelected ? 'var(--color-accent, #c4837a)' : '';
      check.style.borderColor = isSelected ? 'var(--color-accent, #c4837a)' : 'rgba(196,131,122,0.3)';
    }
    if (checkIcon) {
      checkIcon.classList.toggle('hidden', !isSelected);
    }
  });

  state.selectedPayment = method;

  // Show/hide bank info
  const bankInfo = document.getElementById('bankInfo');
  if (bankInfo) {
    bankInfo.classList.toggle('hidden', method !== 'bank');
  }
}

// ═══════════════════════════════════════════════════════
// PROCESS CHECKOUT
// ═══════════════════════════════════════════════════════
function processCheckout() {
  // Validate shipping info
  if (!state.shippingInfo.fullName || !state.shippingInfo.phone) {
    showToast('Vui lòng điền thông tin giao hàng trước', 'warning');
    setTimeout(() => window.location.href = '../checkout/checkout.html', 1500);
    return;
  }

  if (!state.cartItems.length) {
    showToast('Giỏ hàng trống', 'error');
    return;
  }

  const orderNumber = generateOrderNumber();
  const invoiceOption = document.querySelector('input[name="invoiceOption"]:checked')?.value || 'no';

  state.orderData = {
    orderNumber,
    items: state.cartItems,
    shippingInfo: state.shippingInfo,
    shipping: state.selectedShipping,
    payment: state.selectedPayment,
    subtotal: getSubtotal(),
    discount: state.discountAmount,
    total: getTotal(),
    wantInvoice: invoiceOption === 'yes',
    createdAt: new Date().toISOString(),
  };

  // Save order to localStorage
  saveOrder(state.orderData);

  // Route by payment method
  if (state.selectedPayment === 'vnpay') {
    processVNPAY(orderNumber);
  } else if (state.selectedPayment === 'momo') {
    processMoMo(orderNumber);
  } else {
    // COD or bank transfer
    clearCart();
    showSuccessModal(orderNumber);
  }
}

function saveOrder(order) {
  try {
    const orders = JSON.parse(localStorage.getItem('eloraOrders') || '[]');
    orders.unshift(order);
    localStorage.setItem('eloraOrders', JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to save order:', e);
  }
}

function clearCart() {
  localStorage.removeItem('eloraCart');
  localStorage.removeItem('cart');
}

// ═══════════════════════════════════════════════════════
// MODALS
// ═══════════════════════════════════════════════════════
function showSuccessModal(orderNumber) {
  setElText('orderNumber', orderNumber);
  showModal('successModal');
}

function showModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('hidden');
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Animate in
    const content = modal.querySelector('.modal-content');
    if (content) {
      content.style.opacity = '0';
      content.style.transform = 'translateY(20px) scale(0.97)';
      requestAnimationFrame(() => {
        content.style.transition = 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0) scale(1)';
      });
    }
  }
}

function hideModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('hidden');
    modal.style.display = '';
    document.body.style.overflow = '';
  }
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  const modals = ['successModal', 'invoiceModal', 'vnpayModal', 'vnpaySuccessModal', 'vnpayProcessingModal'];
  modals.forEach(id => {
    const modal = document.getElementById(id);
    if (modal && e.target === modal) hideModal(id);
  });
});

// ═══════════════════════════════════════════════════════
// VNPAY FLOW
// ═══════════════════════════════════════════════════════
function processVNPAY(orderNumber) {
  // Show payment QR/detail modal
  const modal = document.getElementById('vnpayModal');
  const content = document.getElementById('vnpayContent');

  if (content) {
    content.innerHTML = buildVNPAYModal(orderNumber);
  }

  showModal('vnpayModal');
}

function buildVNPAYModal(orderNumber) {
  const total = formatCurrency(getTotal());
  return `
    <div class="p-8">
      <div class="text-center mb-8">
        <div class="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-4">
          <img src="https://vinadesign.vn/uploads/images/2023/10/vnpay-logo-vinadesign-25-12-53-38.jpg" 
               alt="VNPAY" class="h-8 object-contain">
        </div>
        <h3 class="text-2xl font-display mb-2">Thanh toán VNPAY</h3>
        <p class="text-text-soft/60 text-sm">Quét mã QR hoặc chuyển khoản theo thông tin bên dưới</p>
      </div>

      <!-- Simulated QR -->
      <div class="flex justify-center mb-6">
        <div class="w-48 h-48 border-2 border-accent/30 rounded-2xl flex items-center justify-center bg-primary/10">
          <div class="text-center">
            <span class="material-symbols-outlined text-5xl text-accent/40">qr_code_2</span>
            <p class="text-xs text-text-soft/40 mt-2">QR Code</p>
          </div>
        </div>
      </div>

      <div class="bg-primary/10 rounded-2xl p-5 space-y-3 mb-6 text-sm">
        <div class="flex justify-between">
          <span class="text-text-soft/60">Mã đơn hàng</span>
          <span class="font-medium">${orderNumber}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-text-soft/60">Số tiền</span>
          <span class="font-medium text-accent text-lg">${total}</span>
        </div>
        <div class="flex justify-between">
          <span class="text-text-soft/60">Nội dung</span>
          <span class="font-medium">ELORA ${orderNumber}</span>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button onclick="hideModal('vnpayModal')" 
                class="border border-accent/30 text-text-soft py-3 rounded-full text-xs tracking-[0.2em] uppercase hover:bg-primary/20 transition-all">
          Huỷ
        </button>
        <button onclick="simulateVNPAYSuccess('${orderNumber}')" 
                class="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-full text-xs tracking-[0.2em] uppercase transition-all">
          Xác nhận đã TT
        </button>
      </div>
    </div>
  `;
}

function simulateVNPAYSuccess(orderNumber) {
  hideModal('vnpayModal');
  showModal('vnpayProcessingModal');

  setTimeout(() => {
    hideModal('vnpayProcessingModal');
    clearCart();
    setElText('vnpayOrderNumber', `Mã đơn hàng: ${orderNumber}`);
    showModal('vnpaySuccessModal');
  }, 2500);
}

// ═══════════════════════════════════════════════════════
// MOMO FLOW
// ═══════════════════════════════════════════════════════
function processMoMo(orderNumber) {
  // For demo, treat same as success
  clearCart();
  showSuccessModal(orderNumber);
}

// ═══════════════════════════════════════════════════════
// ELECTRONIC INVOICE (PDF via jsPDF)
// ═══════════════════════════════════════════════════════
function viewElectronicInvoice() {
  if (!state.orderData) return;

  const modal = document.getElementById('invoiceModal');
  const content = document.getElementById('invoiceContent');

  if (content) {
    content.innerHTML = buildInvoiceHTML(state.orderData);
  }

  // Hide success modals, show invoice
  hideModal('successModal');
  hideModal('vnpaySuccessModal');
  showModal('invoiceModal');
}

function buildInvoiceHTML(order) {
  const itemsHTML = order.items.map(item => `
    <tr>
      <td class="py-3 pr-4">${item.name}</td>
      <td class="py-3 text-center">${item.quantity}</td>
      <td class="py-3 text-right">${formatCurrency(item.price)}</td>
      <td class="py-3 text-right font-medium">${formatCurrency(item.price * item.quantity)}</td>
    </tr>
  `).join('');

  const paymentLabel = {
    cod: 'Thanh toán khi nhận hàng (COD)',
    bank: 'Chuyển khoản ngân hàng',
    momo: 'Ví MoMo',
    vnpay: 'VNPAY',
  }[order.payment] || order.payment;

  const shippingLabel = {
    standard: 'Giao hàng tiêu chuẩn',
    express: 'Giao hàng nhanh',
    pickup: 'Nhận tại cửa hàng',
  }[order.shipping.method] || order.shipping.method;

  return `
    <div class="p-8 lg:p-12 font-body" id="invoicePrintArea">
      <!-- Invoice Header -->
      <div class="flex items-start justify-between mb-10">
        <div>
          <div class="flex items-center gap-2 mb-2">
            <span class="material-symbols-outlined text-accent text-2xl">local_florist</span>
            <h1 class="text-2xl font-display tracking-[0.15em]">ELORA</h1>
          </div>
          <p class="text-xs text-text-soft/50">123 Văn Quán, Hà Đông, TP. Hà Nội</p>
          <p class="text-xs text-text-soft/50">hello@elora.vn · 1900 1234</p>
        </div>
        <div class="text-right">
          <p class="text-xs text-text-soft/40 uppercase tracking-[0.2em]">Hóa đơn điện tử</p>
          <p class="font-display text-xl mt-1">${order.orderNumber}</p>
          <p class="text-xs text-text-soft/40 mt-1">${formatDate(order.createdAt)}</p>
        </div>
      </div>

      <!-- Customer Info -->
      <div class="grid grid-cols-2 gap-8 mb-8 p-5 bg-primary/10 rounded-2xl">
        <div>
          <p class="text-xs text-text-soft/40 uppercase tracking-[0.15em] mb-2">Người nhận</p>
          <p class="font-medium">${order.shippingInfo.fullName || '—'}</p>
          <p class="text-sm text-text-soft/60">${order.shippingInfo.phone || ''}</p>
          <p class="text-sm text-text-soft/60">${order.shippingInfo.address || ''}${order.shippingInfo.city ? ', ' + order.shippingInfo.city : ''}</p>
        </div>
        <div>
          <p class="text-xs text-text-soft/40 uppercase tracking-[0.15em] mb-2">Thanh toán</p>
          <p class="text-sm">${paymentLabel}</p>
          <p class="text-xs text-text-soft/40 uppercase tracking-[0.15em] mt-3 mb-2">Vận chuyển</p>
          <p class="text-sm">${shippingLabel}</p>
        </div>
      </div>

      <!-- Items Table -->
      <table class="w-full text-sm mb-6">
        <thead>
          <tr class="border-b-2 border-primary/30">
            <th class="pb-3 text-left font-medium text-text-soft/60 text-xs uppercase tracking-[0.15em]">Sản phẩm</th>
            <th class="pb-3 text-center font-medium text-text-soft/60 text-xs uppercase tracking-[0.15em]">SL</th>
            <th class="pb-3 text-right font-medium text-text-soft/60 text-xs uppercase tracking-[0.15em]">Đơn giá</th>
            <th class="pb-3 text-right font-medium text-text-soft/60 text-xs uppercase tracking-[0.15em]">Thành tiền</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-primary/20">
          ${itemsHTML}
        </tbody>
      </table>

      <!-- Totals -->
      <div class="flex justify-end">
        <div class="w-64 space-y-2">
          <div class="flex justify-between text-sm">
            <span class="text-text-soft/60">Tạm tính</span>
            <span>${formatCurrency(order.subtotal)}</span>
          </div>
          <div class="flex justify-between text-sm">
            <span class="text-text-soft/60">Phí vận chuyển</span>
            <span>${order.shipping.price === 0 ? 'Miễn phí' : formatCurrency(order.shipping.price)}</span>
          </div>
          ${order.discount > 0 ? `
          <div class="flex justify-between text-sm">
            <span class="text-text-soft/60">Giảm giá</span>
            <span class="text-accent">-${formatCurrency(order.discount)}</span>
          </div>` : ''}
          <div class="flex justify-between font-display text-lg pt-3 border-t-2 border-primary/30">
            <span>Tổng cộng</span>
            <span class="text-accent">${formatCurrency(order.total)}</span>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="mt-10 pt-6 border-t border-primary/20 text-center text-xs text-text-soft/40">
        <p>Cảm ơn bạn đã tin tưởng và mua sắm tại ELORA ✿</p>
        <p class="mt-1">Mọi thắc mắc vui lòng liên hệ: hello@elora.vn · 1900 1234</p>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex gap-3 px-8 pb-8">
      <button onclick="hideModal('invoiceModal')" 
              class="flex-1 border border-accent/30 text-text-soft py-3 rounded-full text-xs tracking-[0.2em] uppercase hover:bg-primary/20 transition-all">
        Đóng
      </button>
      <button onclick="downloadInvoicePDF()" 
              class="flex-1 bg-accent hover:bg-accent/80 text-white py-3 rounded-full text-xs tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-2">
        <span class="material-symbols-outlined text-base">download</span>
        Tải PDF
      </button>
    </div>
  `;
}

async function downloadInvoicePDF() {
  const printArea = document.getElementById('invoicePrintArea');
  if (!printArea) return;

  if (typeof html2canvas === 'undefined' || typeof window.jspdf === 'undefined') {
    showToast('Đang tải thư viện PDF...', 'info');
    return;
  }

  try {
    const canvas = await html2canvas(printArea, { scale: 2, useCORS: true });
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgData = canvas.toDataURL('image/png');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`ELORA-HoaDon-${state.orderData?.orderNumber || 'invoice'}.pdf`);
    showToast('Đã tải hóa đơn PDF!', 'success');
  } catch (e) {
    console.error(e);
    showToast('Không thể tải PDF. Vui lòng thử lại.', 'error');
  }
}

// ═══════════════════════════════════════════════════════
// TOAST NOTIFICATION
// ═══════════════════════════════════════════════════════
function showToast(message, type = 'info') {
  // Remove existing toasts
  document.querySelectorAll('.elora-toast').forEach(t => t.remove());

  const colors = {
    success: 'bg-green-50 border-green-200 text-green-700',
    error: 'bg-red-50 border-red-200 text-red-700',
    warning: 'bg-amber-50 border-amber-200 text-amber-700',
    info: 'bg-primary/20 border-accent/20 text-text-soft',
  };

  const icons = { success: 'check_circle', error: 'error', warning: 'warning', info: 'info' };

  const toast = document.createElement('div');
  toast.className = `elora-toast fixed top-24 right-6 z-[9999] flex items-center gap-3 px-5 py-4 rounded-2xl border shadow-xl backdrop-blur-xl transition-all duration-500 ${colors[type] || colors.info}`;
  toast.style.transform = 'translateX(120%)';
  toast.innerHTML = `
    <span class="material-symbols-outlined">${icons[type] || 'info'}</span>
    <span class="text-sm font-medium">${message}</span>
  `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.transform = 'translateX(0)';
  });

  setTimeout(() => {
    toast.style.transform = 'translateX(120%)';
    setTimeout(() => toast.remove(), 500);
  }, 3500);
}

// ═══════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════
function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
    .format(amount)
    .replace('₫', '₫')
    .replace('VND', '₫');
}

function formatDate(isoString) {
  const d = new Date(isoString);
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function generateOrderNumber() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `EL-${ts}-${rand}`;
}

function setElText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ═══════════════════════════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════════════════════════
function initMobileMenu() {
  const btn = document.getElementById('menuButton');
  const menu = document.getElementById('mobileMenu');
  if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.toggle('hidden'));
  }
}

// ═══════════════════════════════════════════════════════
// NEWSLETTER (basic)
// ═══════════════════════════════════════════════════════
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail')?.value;
    if (email) {
      showToast('Đăng ký nhận tin thành công!', 'success');
      form.reset();
    }
  });
}

// ═══════════════════════════════════════════════════════
// CART BUTTON (if main.js not loaded)
// ═══════════════════════════════════════════════════════
function handleCartClick() {
  window.location.href = '../gio-hang/gio-hang.html';
}