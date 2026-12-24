
interface IpResponse {
  ip: string;
}

const API_URL = "https://api.ipify.org?format=json";

const getIpApi = async (): Promise<string> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Не удалось получить IP-адрес");
  }

  const data: IpResponse = await response.json();

  if (!data.ip) {
    throw new Error("API вернул некорректный IP-адрес");
  }

  return data.ip;
};

export default getIpApi;
