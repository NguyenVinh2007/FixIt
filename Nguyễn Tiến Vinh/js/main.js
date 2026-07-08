// main.js - Trang khách hàng FixIt
let allServices = [];
let currentCategory = 'all';

document.addEventListener('DOMContentLoaded', async () => {
    allServices = await getServices();
    renderServices(allServices.slice(0, 8));

    // Tìm kiếm
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.addEventListener('input', applyFilters);
});

function renderServices(services) {
    const container = document.getElementById('services-list');
    container.innerHTML = '';

    if (services.length === 0) {
        container.innerHTML = `<p class="col-12 text-center text-muted py-5">Không tìm thấy dịch vụ nào.</p>`;
        return;
    }

    services.forEach(service => {
        const cardHTML = `
            <div class="col-md-4 col-lg-3 mb-4">
                <div class="card h-100">
                    <img src="${service.image || 'https://via.placeholder.com/300x200?text=FixIt'}" 
                         class="card-img-top" alt="${service.name}" style="height: 180px; object-fit: cover;">
                    <div class="card-body d-flex flex-column">
                        <span class="badge bg-info mb-2">${service.category || 'Khác'}</span>
                        <h5 class="card-title">${service.name}</h5>
                        <p class="card-text text-muted flex-grow-1">${service.description || ''}</p>
                        
                        <div class="mt-auto">
                            <p class="service-price mb-3 fs-5 fw-bold text-primary">
                                ${Number(service.price || 0).toLocaleString('vi-VN')} ₫
                            </p>
                            <button class="btn btn-primary w-100 book-btn" data-id="${service.id}">
                                📅 Đặt lịch ngay
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });

    attachBookButtons();
}

function attachBookButtons() {
    document.querySelectorAll('.book-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const serviceId = this.getAttribute('data-id');
            const service = allServices.find(s => String(s.id) === String(serviceId));
            if (service) {
                showBookingModal(service);
            } else {
                alert('Không tìm thấy dịch vụ!');
            }
        });
    });
}

function applyFilters() {
    const keyword = document.getElementById('searchInput').value.toLowerCase().trim();

    let filtered = allServices;

    if (currentCategory !== 'all') {
        filtered = filtered.filter(s => s.category === currentCategory);
    }

    if (keyword) {
        filtered = filtered.filter(service => 
            service.name.toLowerCase().includes(keyword) ||
            (service.description && service.description.toLowerCase().includes(keyword))
        );
    }

    renderServices(filtered.slice(0, 8));
}

function filterByCategory(category) {
    currentCategory = category;
    
    const buttons = document.querySelectorAll('.btn-group button');
    buttons.forEach(btn => {
        if ((category === 'all' && btn.textContent === 'Tất cả') || btn.textContent === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    applyFilters();
}

// ====================== MODAL ĐẶT LỊCH ======================
function showBookingModal(service) {
    const modalHTML = `
        <div class="modal fade" id="bookingModal" tabindex="-1">
            <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content">
                    <div class="modal-header bg-primary text-white">
                        <h5 class="modal-title">📅 Đặt lịch: ${service.name}</h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-5">
                                <img src="${service.image}" class="img-fluid rounded mb-3" style="height: 220px; object-fit: cover; width:100%;">
                                <h5>${service.name}</h5>
                                <h4 class="text-primary">${Number(service.price).toLocaleString('vi-VN')} ₫</h4>
                            </div>
                            <div class="col-md-7">
                                <form id="bookingForm">
                                    <div class="mb-3">
                                        <label>Họ và tên <span class="text-danger">*</span></label>
                                        <input type="text" class="form-control" id="customerName" required>
                                    </div>
                                    <div class="row">
                                        <div class="col-6 mb-3">
                                            <label>SĐT <span class="text-danger">*</span></label>
                                            <input type="tel" class="form-control" id="phone" required>
                                        </div>
                                        <div class="col-6 mb-3">
                                            <label>Ngày <span class="text-danger">*</span></label>
                                            <input type="date" class="form-control" id="date" required>
                                        </div>
                                    </div>
                                    <div class="mb-3">
                                        <label>Địa chỉ <span class="text-danger">*</span></label>
                                        <input type="text" class="form-control" id="address" required>
                                    </div>
                                    <div class="mb-3">
                                        <label>Ghi chú</label>
                                        <textarea class="form-control" id="note" rows="3"></textarea>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
                        <button type="button" class="btn btn-success" onclick="submitBooking(${service.id})">Xác nhận đặt lịch</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('bookingModal')?.remove();
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    new bootstrap.Modal(document.getElementById('bookingModal')).show();
}

async function submitBooking(serviceId) {
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const date = document.getElementById('date').value;

    if (!name || !phone || !address || !date) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    const bookingData = {
        Ten: name,
        SoDienThoai: phone,
        DiaChi: address,
        Ngay: date,
        Status: "Pending",
        createdAt: new Date().toISOString()
    };

    try {
        await fetch('https://6a40bcfd1ff1d27becc0ee57.mockapi.io/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });
        alert("✅ Đặt lịch thành công!");
        bootstrap.Modal.getInstance(document.getElementById('bookingModal')).hide();
    } catch (e) {
        alert("Lỗi khi đặt lịch!");
    }
}
function showSupport() {
    new bootstrap.Modal(document.getElementById('supportModal')).show();
}