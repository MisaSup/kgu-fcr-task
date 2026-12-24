export const formatTimeAgo = (date) => {
    const currentDate = Date.now();
    const targetDate = new Date(date);

    const diff = currentDate - targetDate.getTime();

    const SECOND = 1000;
    const MINUTE = 60 * SECOND;
    const HOUR = 60 * MINUTE;
    const DAY = 24 * HOUR;

    // Меньше одной минуты
    if (diff < MINUTE) {
        return 'just now';
    }

    // Меньше одного часа
    if (diff < HOUR) {
        const minutes = Math.floor(diff / MINUTE);

        return minutes === 1
            ? '1 minute ago'
            : `${minutes} minutes ago`;
    }

    // Меньше 24 часов
    if (diff < DAY) {
        const hours = Math.floor(diff / HOUR);

        return hours === 1
            ? '1 hour ago'
            : `${hours} hours ago`;
    }

    // Меньше двух суток
    if (diff < 2 * DAY) {
        return 'yesterday';
    }

    // Меньше семи суток
    if (diff < 7 * DAY) {
        const days = Math.floor(diff / DAY);

        return `${days} days ago`;
    }

    // Семь суток и больше — DD.MM.YYYY
    const day = String(targetDate.getDate()).padStart(2, '0');
    const month = String(targetDate.getMonth() + 1).padStart(2, '0');
    const year = targetDate.getFullYear();

    return `${day}.${month}.${year}`;
};