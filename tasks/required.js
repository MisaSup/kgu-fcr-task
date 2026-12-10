
/*
    task-00
*/
export const helloWorld = () => {
    const message = 'Hello, World!';
    console.log(message);
    return message;
};

/*
    task-01
*/
export const getString = (str) => {
    return typeof str === 'string' ? str : undefined;
};

/*
    task-02
*/
export const getLength = (arr) => {
    return arr.length;
};

export const getFirst = (arr) => {
    return arr[0];
};

export const getLast = (arr) => {
    return arr[arr.length - 1];
};

export const pushElement = (arr, elem) => {
    arr.push(elem);
    return arr;
};

export const popElement = (arr) => {
    return arr.pop();
};

/*
    task-03
*/
export const getAnimalDescription = (obj) => {
    const { animal, legs, color } = obj;
    return `The ${color} ${animal} has ${legs} legs`;
};

/*
    task-04
*/
export const getObjKeys = (obj) => {
    return Object.keys(obj);
};

export const getObjValues = (obj) => {
    return Object.values(obj);
};

/*
    task-05
*/
export const patchObj = (obj, updates) => {
    return { ...obj, ...updates };
};

/*
    task-06
*/
export const deleteItem = (arr, item) => {
    return arr.filter(element => element !== item);
};

/*
    task-07
*/
export const multiplyByTwo = (arr) => {
    return arr.map(item => item * 2);
};

/*
    task-08
*/
export const getAssessments = (arr) => {
    return arr.reduce((result, count) => {
        if (count === 10) {
            result[5]++;
        } else if (count >= 8) {
            result[4]++;
        } else if (count >= 5) {
            result[3]++;
        } else {
            result[2]++;
        }

        return result;
    }, { 5: 0, 4: 0, 3: 0, 2: 0 });
};

/*
    task-09
*/
export const hasBoolean = (arr) => {
    return arr.some(item => typeof item === 'boolean');
};

export const isStringArray = (arr) => {
    return arr.length > 0 && arr.every(item => typeof item === 'string');
};

/*
    task-10
*/
export const return2007 = (str) => {
    return str
        .split('')
        .reduce((result, char, index) => {
            const replaced = char === 'В' ? 'Ф' : char === 'в' ? 'ф' : char;

            result.push(
                index % 2 === 0
                    ? replaced.toUpperCase()
                    : replaced.toLowerCase()
            );

            return result;
        }, [])
        .join('') + ':*';
};
