// admin.js - Logic trang quản trị

document.addEventListener('DOMContentLoaded', () => {
    loadAdminServices();
    loadBookings();
});

// Load danh sách dịch vụ cho Admin
async function loadAdminServices() {
    const services = await getServices();
    const container = document.getElementById('admin-services-list');
    container.innerHTML = '';

    services.forEach((service, index) => {
        const html = `
            <div class="col-md-4 col-lg-3 mb-4 fade-in" style="animation-delay: ${index * 0.1}s">
                <div class="card">
                    <img src="${service.image}" class="card-img-top" style="height: 160px; object-fit: cover;">
                    <div class="card-body">
                        <h5>${service.name}</h5>
                        <p class="text-primary fw-bold">${Number(service.price).toLocaleString('vi-VN')} ₫</p>
                        <p class="small text-muted">${service.category}</p>
                        <button class="btn btn-warning btn-sm me-2" onclick="editService('${service.id}')">Sửa</button>
                        <button class="btn btn-danger btn-sm" onclick="deleteService('${service.id}')">Xóa</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += html;
    });
}

// Load danh sách đơn đặt lịch
async function loadBookings() {
    const bookings = await getOrders();
    const container = document.getElementById('admin-bookings-list');
    
    let html = `<table class="table table-hover">
        <thead class="table-dark">
            <tr>
                <th>Khách hàng</th>
                <th>SĐT</th>
                <th>Địa chỉ</th>
                <th>Ngày</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
            </tr>
        </thead>
        <tbody>`;

    bookings.forEach(b => {
        html += `
            <tr>
                <td>${b.Ten || 'Không tên'}</td>
                <td>${b.SoDienThoai || ''}</td>
                <td>${b.DiaChi || ''}</td>
                <td>${b.Ngay || ''} ${b.Gio || ''}</td>
                <td><span class="badge bg-warning">${b.Status || 'Pending'}</span></td>
                <td>
                    <button class="btn btn-sm btn-success" onclick="updateBookingStatus('${b.id}', 'Confirmed')">Xác nhận</button>
                </td>
            </tr>`;
    });

    html += `</tbody></table>`;
    container.innerHTML = html || '<p>Chưa có đơn đặt lịch nào.</p>';
}

// Các hàm placeholder (sẽ hoàn thiện sau)
function showAddServiceModal() {
    alert("Chức năng thêm dịch vụ sẽ được triển khai sau!");
}

function editService(id) {
    alert("Chỉnh sửa dịch vụ ID: " + id);
}

function deleteService(id) {
    if (confirm("Bạn có chắc muốn xóa dịch vụ này?")) {
        alert("Đã xóa dịch vụ ID: " + id);
        loadAdminServices();
    }
}

function updateStatus(id) {
    alert("Đã cập nhật trạng thái đơn hàng ID: " + id);
    loadBookings();
}