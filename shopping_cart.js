function createCart() {
    let items = [];
    const discountCodes = {
        'SALE10': 0.1,
        'SALE20': 0.2,
        'FREESHIP': 30000
    };
    let appliedDiscount = null;

    return {
        addItem(product, quantity = 1) {
            const existing = items.find(item => item.id === product.id);
            if (existing) {
                existing.quantity += quantity;
            } else {
                items.push({ ...product, quantity });
            }
        },

        removeItem(productId) {
            items = items.filter(item => item.id !== productId);
        },

        updateQuantity(productId, newQuantity) {
            const item = items.find(i => i.id === productId);
            if (item) {
                if (newQuantity <= 0) {
                    this.removeItem(productId);
                } else {
                    item.quantity = newQuantity;
                }
            }
        },

        getTotal() {
            let subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            if (appliedDiscount) {
                if (appliedDiscount.type === 'percent') {
                    return Math.round(subtotal * (1 - appliedDiscount.value));
                } else {
                    return Math.max(0, subtotal - appliedDiscount.value);
                }
            }
            return subtotal;
        },

        applyDiscount(code) {
            if (discountCodes[code] !== undefined) {
                const discount = discountCodes[code];
                if (typeof discount === 'number' && discount < 1) {
                    appliedDiscount = { type: 'percent', value: discount };
                } else {
                    appliedDiscount = { type: 'fixed', value: discount };
                }
                console.log(`Áp dụng mã ${code}`);
            } else {
                console.log('Mã không hợp lệ');
            }
        },

        printCart() {
            const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const total = this.getTotal();
            const discount = subtotal - total;

            console.log('┌──────────────────────────────────────────┐');
            console.log('│ # │ Sản phẩm       │ SL │ Đơn giá   │ Tổng       │');
            console.log('├──────────────────────────────────────────┤');
            items.forEach((item, idx) => {
                const name = item.name.substring(0, 13).padEnd(13);
                const qty = String(item.quantity).padEnd(2);
                const price = item.price.toLocaleString('vi-VN').padStart(10);
                const itemTotal = (item.price * item.quantity).toLocaleString('vi-VN').padStart(10);
                console.log(`│ ${idx + 1} │ ${name} │ ${qty}│ ${price}  │ ${itemTotal}  │`);
            });
            console.log('├──────────────────────────────────────────┤');
            console.log(`│ Tổng cộng:                    ${subtotal.toLocaleString('vi-VN').padStart(10)}đ │`);
            if (discount > 0) {
                console.log(`│ Giảm giá:                      ${discount.toLocaleString('vi-VN').padStart(10)}đ │`);
            }
            console.log(`│ THANH TOÁN:                   ${total.toLocaleString('vi-VN').padStart(10)}đ │`);
            console.log('└──────────────────────────────────────────┘');
        },

        getItemCount() {
            return items.reduce((count, item) => count + item.quantity, 0);
        },

        clearCart() {
            items = [];
        },

        getItems() {
            return items;
        }
    };
}

const cart = createCart();

console.log('=== TEST SHOPPING CART ===\n');
cart.addItem({ id: 1, name: 'iPhone 16', price: 25990000 }, 1);
cart.addItem({ id: 3, name: 'AirPods Pro', price: 6990000 }, 2);
cart.addItem({ id: 1, name: 'iPhone 16', price: 25990000 }, 1);

console.log('Sau thêm hàng:');
cart.printCart();

console.log('\n--- Áp dụng SALE10 ---');
cart.applyDiscount('SALE10');
cart.printCart();

console.log(`\nSố SP trong giỏ: ${cart.getItemCount()}`);

console.log('\n--- Xóa AirPods Pro ---');
cart.removeItem(3);
console.log(`Số SP sau xóa: ${cart.getItemCount()}`);
cart.printCart();

module.exports = { createCart };
