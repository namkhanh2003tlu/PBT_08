# PHIẾU BÀI TẬP 08 — JAVASCRIPT FUNCTIONS, ARRAYS & OBJECTS

## PHẦN A — KIỂM TRA ĐỌC HIỂU

### Câu A1 — Function Declaration vs Expression vs Arrow

Ba cách viết hàm `tinhThue`:
1. **Function Declaration:**
   ```javascript
   function tinhThueDeclaration(luong) {
       const thue = luong > 11000000 ? luong * 0.1 : 0;
       return { thue, thuc_nhan: luong - thue };
   }
   ```
2. **Function Expression:**
   ```javascript
   const tinhThueExpression = function(luong) {
       const thue = luong > 11000000 ? luong * 0.1 : 0;
       return { thue, thuc_nhan: luong - thue };
   };
   ```
3. **Arrow Function:**
   ```javascript
   const tinhThueArrow = (luong) => {
       const thue = luong > 11000000 ? luong * 0.1 : 0;
       return { thue, thuc_nhan: luong - thue };
   };
   ```

**Khác nhau về hoisting:**
- Function Declaration được hoisted, có thể gọi trước khi định nghĩa.
- Function Expression (var/let/const) không hoisted ở cách thông thường; `var` hoisted nhưng bằng `undefined`, `let/const` có TDZ.
- Arrow Function hoạt động như Expression, không được hoisted.

**Ví dụ:**
```javascript
console.log(tinhThueDeclaration(15000000)); // OK, hoisting
// console.log(tinhThueExpression(15000000)); // ReferenceError
```

### Câu A2 — Scope & Closure

**Đoạn 1 (Counter with Closure):**
```
c.increment() → 1
c.increment() → 2
c.increment() → 3
c.decrement() → 2
c.getCount() → 2
```
Giải thích: Closure giữ lại biến `count` sau khi `counter()` trả về.

**Đoạn 2 (var vs let trong setTimeout):**
```
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2
```

**Tại sao:**
- `var` có function scope, nên khi callback `setTimeout` chạy sau 100ms, `i` đã là 3 ở cả 3 lần.
- `let` có block scope, mỗi vòng lặp tạo biến `j` mới nên callback giữ được giá trị đúng (0, 1, 2).

### Câu A3 — Array Methods

```javascript
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

1. nums.filter(n => n % 2 === 0)                                      // [2, 4, 6, 8, 10]
2. nums.map(n => n * 3)                                               // [3, 6, 9, ..., 30]
3. nums.reduce((sum, n) => sum + n, 0)                               // 55
4. nums.find(n => n > 7)                                             // 8
5. nums.some(n => n > 10)                                            // false
6. nums.every(n => n > 0)                                            // true
7. nums.map(n => `Số ${n} là ${n % 2 === 0 ? 'chẵn' : 'lẻ'}`)      // ["Số 1 là lẻ", ...]
8. [...nums].reverse()                                               // [10, 9, ..., 1]
```

### Câu A4 — Object Destructuring & Spread

```javascript
const product = {
    name: "iPhone 16",
    price: 25990000,
    specs: { ram: 8, storage: 256, color: "Titan" }
};

// Destructuring
const { name, price, specs: { ram, color } } = product;
console.log(name, price, ram, color);    // iPhone 16 25990000 8 Titan
console.log(specs);                      // ReferenceError: specs is not defined (không extract specs)

// Spread
const updated = { ...product, price: 23990000, sale: true };
console.log(updated.price);              // 23990000
console.log(updated.sale);               // true
console.log(product.price);              // 25990000 (gốc không đổi)

// Spread gotcha (Shallow Copy)
const copy = { ...product };
copy.specs.ram = 16;
console.log(product.specs.ram);          // 16 (vì specs là object, shallow copy)
```

Giải thích: Spread `{...product}` chỉ copy properties level 1. `specs` là object nên vẫn tham chiếu gốc.

## PHẦN C — SUY LUẬN

### Câu C1 — Refactor Code

**Trước (ugly):**
```javascript
function processOrders(orders) {
    var result = [];
    for (var i = 0; i < orders.length; i++) {
        if (orders[i].status === "completed") {
            if (orders[i].total > 100000) {
                var item = {};
                item.id = orders[i].id;
                item.customer = orders[i].customer;
                item.total = orders[i].total;
                item.discount = orders[i].total * 0.1;
                item.finalTotal = orders[i].total - item.discount;
                result.push(item);
            }
        }
    }
    // Bubble sort...
    return result;
}
```

**Sau (refactored):**
```javascript
function processOrders(orders) {
    return orders
        .filter(o => o.status === "completed" && o.total > 100000)
        .map(o => ({ ...o, discount: o.total * 0.1, finalTotal: o.total * 0.9 }))
        .sort((a, b) => b.finalTotal - a.finalTotal);
}
```

Cải thiện:
- Dùng `filter` + `map` + `sort` thay vì nested loops
- Dùng `let/const` thay vì `var`
- Dùng arrow functions dễ đọc hơn
- Destructuring + spread `{...o}` để tạo object mới

### Câu C2 — Thiết kế miniArray

```javascript
const miniArray = {
    map(arr, fn) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            result.push(fn(arr[i], i, arr));
        }
        return result;
    },

    filter(arr, fn) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            if (fn(arr[i], i, arr)) result.push(arr[i]);
        }
        return result;
    },

    reduce(arr, fn, initialValue) {
        let accumulator = initialValue;
        for (let i = 0; i < arr.length; i++) {
            accumulator = fn(accumulator, arr[i], i, arr);
        }
        return accumulator;
    }
};

// Test pass:
console.log(miniArray.map([1,2,3], x => x * 2));         // [2, 4, 6]
console.log(miniArray.filter([1,2,3,4], x => x > 2));     // [3, 4]
console.log(miniArray.reduce([1,2,3,4], (a,b) => a+b, 0)); // 10
```

Tầm quan trọng: Hiểu core logic của array methods giúp tối ưu hóa và debug code tốt hơn.
