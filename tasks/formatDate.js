export const formatDate = (date, formatString) => {
    const values = {
        YYYY: date.getFullYear(),
        MM: String(date.getMonth() + 1).padStart(2, '0'),
        DD: String(date.getDate()).padStart(2, '0'),
        HH: String(date.getHours()).padStart(2, '0'),
        mm: String(date.getMinutes()).padStart(2, '0'),
    };

    return formatString.replace(/YYYY|MM|DD|HH|mm/g, (marker) => values[marker]);
};