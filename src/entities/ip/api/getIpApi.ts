interface IpResponse {
  ip: string;
}

export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error("Не удалось получить ответ от сервера");
  }

  const data: IpResponse = await response.json();

  if (typeof data.ip !== "string" || data.ip.length === 0) {
    throw new Error("Сервер вернул некорректный IP-адрес");
  }

  return data.ip;
}