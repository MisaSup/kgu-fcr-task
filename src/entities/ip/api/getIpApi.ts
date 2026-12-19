interface IpifyResponse {
  ip: string;
}

export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const data = (await response.json()) as Partial<IpifyResponse>;

  if (typeof data.ip !== "string" || !data.ip) {
    throw new Error("Некорректный формат ответа от сервиса");
  }

  return data.ip;
}
