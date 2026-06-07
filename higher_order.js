// Higher-Order Functions

// 1. pipe - Nối chuỗi functions
function pipe(...fns) {
    return (value) => fns.reduce((acc, fn) => fn(acc), value);
}

const process = pipe(
    x => x * 2,
    x => x + 10,
    x => x.toString(),
    x => 'Kết quả: ' + x
);

console.log('=== PIPE ===');
console.log(process(5));

// 2. memoize - Cache kết quả
function memoize(fn) {
    const cache = {};
    return function(...args) {
        const key = JSON.stringify(args);
        if (key in cache) {
            return cache[key];
        }
        const result = fn.apply(this, args);
        cache[key] = result;
        return result;
    };
}

const expensiveCalc = memoize((n) => {
    console.log('Đang tính...');
    let result = 0;
    for (let i = 0; i < n; i++) result += i;
    return result;
});

console.log('\n=== MEMOIZE ===');
console.log(expensiveCalc(1000000));
console.log(expensiveCalc(1000000));

// 3. debounce - Chờ user ngừng gõ
function debounce(fn, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
}

const search = debounce((query) => {
    console.log('Searching:', query);
}, 500);

console.log('\n=== DEBOUNCE ===');
console.log('Gọi 3 lần liên tiếp...');
search('iphone');
search('iphone 1');
search('iphone 16');
console.log('(chờ 500ms sẽ thấy: Searching: iphone 16)');

// 4. retry - Thử lại nếu lỗi
async function retry(fn, maxAttempts = 3, delay = 1000) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await fn();
        } catch (error) {
            if (attempt === maxAttempts) throw error;
            console.log(`Lần thứ ${attempt} thất bại, thử lại sau ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}

async function testRetry() {
    let attempts = 0;
    const unreliableFunc = async () => {
        attempts++;
        if (attempts < 3) throw new Error('Lỗi tạm thời');
        return 'Thành công!';
    };

    console.log('\n=== RETRY ===');
    const result = await retry(unreliableFunc, 3, 100);
    console.log('Kết quả:', result);
}

testRetry();

module.exports = { pipe, memoize, debounce, retry };
