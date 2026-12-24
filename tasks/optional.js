export const factorial = (n) => {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
};

export const fibonacci = (index) => {
    if (index < 0) return -1;
    if (index <= 1) return index;
    return fibonacci(index - 1) + fibonacci(index - 2);
};

export const isFalsy = (value) => !value;

export const palindrome = (str) => str === str.split('').reverse().join('');

export const keepRepeated = (str) => {
    const counts = new Map();
    for (const char of str) {
        const key = char.toLowerCase();
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return [...str].filter((char) => counts.get(char.toLowerCase()) > 1).join('');
};

export const uniqueChars = (str) => {
    const seen = new Set();
    return [...str].filter((char) => {
        const key = char.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    }).join('');
};
