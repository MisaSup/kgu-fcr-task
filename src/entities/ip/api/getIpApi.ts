export const getIpApi = async (): Promise<string> => {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error("Не удалось получить IP-адрес");
  }

  const data: { ip: string } = await response.json();

  return data.ip;
};