// Phần A1: Function Declaration, Expression, Arrow
function tinhThueDeclaration(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thue, thuc_nhan: luong - thue };
}

const tinhThueExpression = function(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thue, thuc_nhan: luong - thue };
};

const tinhThueArrow = (luong) => {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thue, thuc_nhan: luong - thue };
};

console.log('=== Phần A1: Function Declaration vs Expression vs Arrow ===');
console.log('Declaration:', tinhThueDeclaration(15000000));
console.log('Expression:', tinhThueExpression(15000000));
console.log('Arrow:', tinhThueArrow(15000000));

// Phần A2: Closure và scope
console.log('\n=== Phần A2: Closure Example ===');
function counter() {
    let count = 0;
    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count
    };
}
const c = counter();
console.log(c.increment());
console.log(c.increment());
console.log(c.increment());
console.log(c.decrement());
console.log(c.getCount());

// Phần A3: Array Methods
console.log('\n=== Phần A3: Array Methods ===');
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('1. Số chẵn:', nums.filter(n => n % 2 === 0));
console.log('2. Nhân 3:', nums.map(n => n * 3));
console.log('3. Tổng:', nums.reduce((sum, n) => sum + n, 0));
console.log('4. Số > 7:', nums.find(n => n > 7));
console.log('5. Có > 10:', nums.some(n => n > 10));
console.log('6. Tất cả > 0:', nums.every(n => n > 0));
console.log('7. Chẵn/lẻ:', nums.map(n => `Số ${n} là ${n % 2 === 0 ? 'chẵn' : 'lẻ'}`));
console.log('8. Đảo ngược:', [...nums].reverse());

// Phần A4: Destructuring & Spread
console.log('\n=== Phần A4: Destructuring & Spread ===');
const product = {
    name: 'iPhone 16',
    price: 25990000,
    specs: { ram: 8, storage: 256, color: 'Titan' }
};

const { name, price, specs: { ram, color } } = product;
console.log('Destructuring:', name, price, ram, color);

const updated = { ...product, price: 23990000, sale: true };
console.log('Updated price:', updated.price);
console.log('Sale:', updated.sale);
console.log('Original price (không đổi):', product.price);

const copy = { ...product };
copy.specs.ram = 16;
console.log('Original specs.ram (thay đổi vì shallow copy):', product.specs.ram);
