interface IpifyResponse {
  ip: string;
}

export const getIpApi = async (): Promise<string> => {
  const response = await fetch("https://api.ipify.org?format=json");

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data: IpifyResponse = await response.json();

  if (!data.ip) {
    throw new Error("Empty IP address");
  }

  return data.ip;
};
