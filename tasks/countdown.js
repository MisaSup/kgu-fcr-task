export const getCountdown = (futureDate) => {
    const diff = new Date(futureDate).getTime() - Date.now();

    // Если дата уже наступила, возвращаем нули
    if (diff <= 0) {
        return {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
        };
    }

    // Переводим оставшееся время в целые секунды
    const totalSeconds = Math.floor(diff / 1000);

    // Вычисляем количество дней
    const days = Math.floor(totalSeconds / (24 * 60 * 60));

    // Вычисляем оставшиеся часы
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));

    // Вычисляем оставшиеся минуты
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);

    // Вычисляем оставшиеся секунды
    const seconds = totalSeconds % 60;

    return {
        days,
        hours,
        minutes,
        seconds,
    };
};