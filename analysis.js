// Câu C1: Refactor ugly code
const orders = [
    { id: 1, customer: 'An', status: 'completed', total: 150000 },
    { id: 2, customer: 'Bình', status: 'completed', total: 85000 },
    { id: 3, customer: 'Chi', status: 'pending', total: 200000 },
    { id: 4, customer: 'Dũng', status: 'completed', total: 250000 },
    { id: 5, customer: 'Em', status: 'completed', total: 75000 }
];

// Cách cũ (ugly):
function processOrdersOld(orders) {
    var result = [];
    for (var i = 0; i < orders.length; i++) {
        if (orders[i].status === 'completed') {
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
    for (var j = 0; j < result.length; j++) {
        for (var k = j + 1; k < result.length; k++) {
            if (result[j].finalTotal < result[k].finalTotal) {
                var temp = result[j];
                result[j] = result[k];
                result[k] = temp;
            }
        }
    }
    return result;
}

// Cách mới (refactored):
function processOrdersNew(orders) {
    return orders
        .filter(o => o.status === 'completed' && o.total > 100000)
        .map(o => ({ ...o, discount: o.total * 0.1, finalTotal: o.total * 0.9 }))
        .sort((a, b) => b.finalTotal - a.finalTotal);
}

console.log('=== REFACTOR ===\n');
console.log('Old way result:');
console.log(processOrdersOld(orders));
console.log('\nNew way result:');
console.log(processOrdersNew(orders));

// Câu C2: miniArray implementation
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
            if (fn(arr[i], i, arr)) {
                result.push(arr[i]);
            }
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

console.log('\n=== MINI ARRAY ===\n');
console.log('map([1,2,3], x => x * 2):', miniArray.map([1, 2, 3], x => x * 2));
console.log('filter([1,2,3,4], x => x > 2):', miniArray.filter([1, 2, 3, 4], x => x > 2));
console.log('reduce([1,2,3,4], (a,b) => a+b, 0):', miniArray.reduce([1, 2, 3, 4], (a, b) => a + b, 0));

module.exports = { processOrdersNew, miniArray };
