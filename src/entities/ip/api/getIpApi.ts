interface IpApiResponse {
  ip: string;
}

export const getIpApi = async (): Promise<string> => {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data: IpApiResponse = await response.json();
  return data.ip;
};
