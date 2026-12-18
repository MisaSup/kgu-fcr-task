type IpifyResponse = {
    ip: string;
};

const IPIFY_URL = 'https://api.ipify.org?format=json';

/**
 * Загружает IP-адрес пользователя и возвращает уже разобранное значение.
 */
export const getIpApi = async (): Promise<string> => {
    const response = await fetch(IPIFY_URL);

    if (!response.ok) {
        throw new Error(`Не удалось получить IP: статус ${response.status}`);
    }

    const data = (await response.json()) as IpifyResponse;

    if (!data.ip) {
        throw new Error('Ответ API не содержит IP-адрес');
    }

    return data.ip;
};
