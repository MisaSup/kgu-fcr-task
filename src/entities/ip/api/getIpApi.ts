type IpifyResponse = {
  ip: string;
};

const IPIFY_URL = "https://api.ipify.org?format=json";

export const getIpApi = async (): Promise<string> => {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const data = (await response.json()) as IpifyResponse;

  if (typeof data?.ip !== "string" || data.ip.length === 0) {
    throw new Error("Invalid response format");
  }

  return data.ip;
};