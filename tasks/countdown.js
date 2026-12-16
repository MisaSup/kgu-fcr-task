/*
    task-countdown
    Напишите функцию getCountdown(futureDate), которая принимает дату в будущем
    и возвращает объект с оставшимся временем:

    {
        days: 2,
        hours: 5,
        minutes: 14,
        seconds: 33
    }

    Если дата уже прошла — вернуть объект с нулями:
    { days: 0, hours: 0, minutes: 0, seconds: 0 }

    Подсказки:
    - разница в миллисекундах: futureDate - Date.now()
    - в сутках 24 часа, в часе 60 минут, в минуте 60 секунд
    - для "извлечения" остатка используйте оператор % (остаток от деления)
    - значения должны быть целыми (Math.floor)
*/

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const EMPTY = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export const getCountdown = (futureDate) => {
    const target = futureDate instanceof Date ? futureDate.getTime() : futureDate;
    const diff = target - Date.now();

    if (diff <= 0) {
        return { ...EMPTY };
    }

    return {
        days: Math.floor(diff / DAY),
        hours: Math.floor(diff / HOUR) % 24,
        minutes: Math.floor(diff / MINUTE) % 60,
        seconds: Math.floor(diff / SECOND) % 60,
    };
};
