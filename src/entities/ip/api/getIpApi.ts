interface IpResponse {
  ip: string;
}

export async function getIpApi(): Promise<string> {
  const response = await fetch('https://api.ipify.org?format=json');
  if (!response.ok) {
    throw new Error('Не удалось получить IP');
  }
  const data: IpResponse = await response.json();
  return data.ip;
}