interface IpApiResponse {
  ip: string;
}

const IP_API_URL = "https://api.ipify.org?format=json";

export const getIpApi = async (): Promise<string> => {
  const response = await fetch(IP_API_URL);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  const data: IpApiResponse = await response.json();

  if (!data.ip) {
    throw new Error("IP-адрес не найден в ответе сервера");
  }

  return data.ip;
};
