const API_BASE = 'https://6a40bcfd1ff1d27becc0ee57.mockapi.io';

// Lấy danh sách dịch vụ
async function getServices() {
    try {
        const res = await fetch(`${API_BASE}/service`);
        if (!res.ok) throw new Error('Lỗi API');
        return await res.json();
    } catch (error) {
        console.error('Error fetching services:', error);
        return [];
    }
}

// Lấy danh sách đơn hàng
async function getOrders() {
    try {
        const res = await fetch(`${API_BASE}/orders`);
        if (!res.ok) throw new Error('Lỗi API');
        return await res.json();
    } catch (error) {
        console.error('Error fetching orders:', error);
        return [];
    }
}

// Lấy 1 dịch vụ theo ID
async function getServiceById(id) {
    try {
        const res = await fetch(`${API_BASE}/service/${id}`);
        return await res.json();
    } catch (e) {
        return null;
    }
}