interface IpifyResponse {
  ip: string;
}

const IPIFY_URL = "https://api.ipify.org?format=json";

export const getIpApi = async (): Promise<string> => {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = (await response.json()) as Partial<IpifyResponse>;

  if (typeof data.ip !== "string" || data.ip.trim().length === 0) {
    throw new Error("Некорректный ответ сервера");
  }

  return data.ip;
};
