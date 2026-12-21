interface IpApiResponse {
  ip: string;
}

const getIpApi = async (): Promise<string> => {
  const response = await fetch("https://api.ipify.org?format=json", {
    signal: AbortSignal.timeout(10000),
  });

  if (!response.ok) {
    throw new Error("Не удалось получить IP-адрес");
  }

  const data: IpApiResponse = await response.json();

  return data.ip;
};

export default getIpApi;