export const helloWorld = () => {
  const message = "Hello, World!";
  console.log(message);
  return message;
};

export const getString = (str) => {
  return str;
};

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

export const getAnimalDescription = (obj) => {
  const { animal, legs, color } = obj;
  return `The ${color} ${animal} has ${legs} legs`;
};

export const getObjKeys = (obj) => {
  return Object.keys(obj);
};

export const getObjValues = (obj) => {
  return Object.values(obj);
};

export const patchObj = (obj, updates) => {
  return { ...obj, ...updates };
};

export const deleteItem = (arr, item) => {
  const index = arr.indexOf(item);
  if (index === -1) {
    return [...arr];
  }
  return [...arr.slice(0, index), ...arr.slice(index + 1)];
};

export const multiplyByTwo = (arr) => {
  return arr.map((num) => num * 2);
};

export const getAssessments = (arr) => {
  const result = {};

  for (const count of arr) {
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
  }

  return result;
};

export const hasBoolean = (arr) => {
  return arr.some((item) => typeof item === "boolean");
};

export const isStringArray = (arr) => {
  if (arr.length === 0) {
    return false;
  }
  return arr.every((item) => typeof item === "string");
};

export const return2007 = (str) => {
  const chars = str.split("").reduce((acc, char, index) => {
    const replaced = char === "В" || char === "в" ? "ф" : char;
    const cased = index % 2 === 0 ? replaced.toUpperCase() : replaced.toLowerCase();
    acc.push(cased);
    return acc;
  }, []);

  return `${chars.join("")}:*`;
};
