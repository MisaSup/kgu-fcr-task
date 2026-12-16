/*
    task-timeAgo
    Напишите функцию formatTimeAgo(date), которая принимает Date (или timestamp)
    и возвращает "человеческое" описание времени относительно текущего момента.

    Правила:
    - меньше 1 минуты      -> "just now"
    - меньше 1 часа        -> "N minutes ago"  (например "5 minutes ago", "1 minute ago")
    - меньше 24 часов      -> "N hours ago"    (например "3 hours ago", "1 hour ago")
    - меньше 2 суток       -> "yesterday"
    - меньше 7 суток       -> "N days ago"     (например "3 days ago")
    - 7 суток и больше     -> "DD.MM.YYYY"     (например "12.10.2023")

    Подсказки:
    - разницу удобно считать в миллисекундах: Date.now() - date.getTime()
    - переведите миллисекунды в минуты/часы/дни и возьмите Math.floor
    - не забудьте про склонение: "1 minute ago", но "2 minutes ago"
    - для формата DD.MM.YYYY пригодятся getDate(), getMonth(), getFullYear()
*/

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const plural = (value, unit) => `${value} ${unit}${value === 1 ? '' : 's'} ago`;

const formatDateParts = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');

    return `${day}.${month}.${date.getFullYear()}`;
};

export const formatTimeAgo = (date) => {
    const target = date instanceof Date ? date : new Date(date);
    const diff = Date.now() - target.getTime();

    if (diff < MINUTE) {
        return 'just now';
    }

    if (diff < HOUR) {
        return plural(Math.floor(diff / MINUTE), 'minute');
    }

    if (diff < DAY) {
        return plural(Math.floor(diff / HOUR), 'hour');
    }

    if (diff < 2 * DAY) {
        return 'yesterday';
    }

    if (diff < 7 * DAY) {
        return plural(Math.floor(diff / DAY), 'day');
    }

    return formatDateParts(target);
};
