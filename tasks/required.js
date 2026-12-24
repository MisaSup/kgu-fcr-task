
export const helloWorld = () => {
    const message = 'Hello, World!';
    console.log(message);
    return message;
};

export const getString = (str) => {
    return typeof str === 'string' ? str : undefined;
};

export const getLength = (arr) => arr.length;
export const getFirst = (arr) => arr[0];
export const getLast = (arr) => arr[arr.length - 1];
export const pushElement = (arr, elem) => {
    arr.push(elem);
    return arr;
};
export const popElement = (arr) => arr.pop();

export const getAnimalDescription = (obj) => {
    const { animal, legs, color } = obj;
    return `The ${color} ${animal} has ${legs} legs`;
};

export const getObjKeys = (obj) => Object.keys(obj);
export const getObjValues = (obj) => Object.values(obj);
export const patchObj = (obj, updates) => ({ ...obj, ...updates });
export const deleteItem = (arr, item) => {
    const index = arr.indexOf(item);
    if (index === -1) return [...arr];
    return [...arr.slice(0, index), ...arr.slice(index + 1)];
};
export const multiplyByTwo = (arr) => arr.map((number) => number * 2);

export const getAssessments = (arr) => {
    const result = { 5: 0, 4: 0, 3: 0, 2: 0 };
    arr.forEach((completed) => {
        const grade = completed === 10 ? 5 : completed >= 8 ? 4 : completed >= 5 ? 3 : 2;
        result[grade] += 1;
    });
    return result;
};

export const hasBoolean = (arr) => arr.some((item) => typeof item === 'boolean');
export const isStringArray = (arr) => arr.length > 0 && arr.every((item) => typeof item === 'string');

export const return2007 = (str) => str
    .split('')
    .reduce((result, char, index) => {
        const converted = char.toLowerCase() === 'в' ? 'ф' : char;
        return result + (index % 2 === 0 ? converted.toUpperCase() : converted.toLowerCase());
    }, '') + ':*';
