interface IpifyResponse {
    ip: string;
}

const IP_API_URL = "https://api.ipify.org?format=json";

export const getIpApi = async (): Promise<string> => {
    const response = await fetch(IP_API_URL);

    if (!response.ok) {
        throw new Error(`Не удалось получить IP-адрес (статус ${response.status})`);
    }

    const data = (await response.json()) as IpifyResponse;

    if (typeof data.ip !== "string") {
        throw new Error("Некорректный ответ API");
    }

    return data.ip;
};
