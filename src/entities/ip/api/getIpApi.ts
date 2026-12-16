const IPIFY_URL = "https://api.ipify.org?format=json";

interface IpifyResponse {
  ip: string;
}

export const getIpApi = async (): Promise<string> => {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data: IpifyResponse = await response.json();

  if (!data.ip) {
    throw new Error("Invalid API response: missing ip field");
  }

  return data.ip;
};
