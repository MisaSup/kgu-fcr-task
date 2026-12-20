
interface IpApiResponse {
  ip: string;
}

export const getIpApi = async (): Promise<string> => {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error("Не удалось получить IP-адрес");
  }

  const data: IpApiResponse = await response.json();

  if (!data.ip) {
    throw new Error("Сервис не вернул IP-адрес");
  }

  return data.ip;
};
