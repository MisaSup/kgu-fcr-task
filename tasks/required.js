
/* task-00 */
export const helloWorld = () => {
    const message = "Hello, World!";
    console.log(message);
    return message;
};

/* task-01 */
export const getString = (str) => {
    if (typeof str === "string") {
        return str;
    }
};

/* task-02 */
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

/* task-03 */
export const getAnimalDescription = (obj) => {
    const { animal, legs, color } = obj;
    return `The ${color} ${animal} has ${legs} legs`;
};

/* task-04 */
export const getObjKeys = (obj) => {
    return Object.keys(obj);
};

export const getObjValues = (obj) => {
    return Object.values(obj);
};

/* task-05 */
export const patchObj = (obj, updates) => {
    return { ...obj, ...updates };
};

/* task-06 */
export const deleteItem = (arr, item) => {
    return arr.filter(element => element !== item);
};

/* task-07 */
export const multiplyByTwo = (arr) => {
    return arr.map(element => element * 2);
};

/* task-08 */
export const getAssessments = (arr) => {
    return arr.reduce((result, count) => {
        let grade;

        if (count === 10) {
            grade = 5;
        } else if (count >= 8) {
            grade = 4;
        } else if (count >= 5) {
            grade = 3;
        } else {
            grade = 2;
        }

        result[grade] = (result[grade] || 0) + 1;
        return result;
    }, {});
};

/* task-09 */
export const hasBoolean = (arr) => {
    return arr.some(element => typeof element === "boolean");
};

export const isStringArray = (arr) => {
    return arr.length > 0 && arr.every(element => typeof element === "string");
};

/* task-10 */
export const return2007 = (str) => {
    return str
        .replace(/в/gi, match => match === "В" ? "Ф" : "ф")
        .split("")
        .reduce((result, char, index) => {
            return result + (index % 2 === 0
                ? char.toUpperCase()
                : char.toLowerCase());
        }, "") + ":*";
};
