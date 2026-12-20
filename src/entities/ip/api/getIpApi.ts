export interface IpApiResponse {
  ip: string;
}

const IPIFY_URL = "https://api.ipify.org?format=json";

export const getIpApi = async (): Promise<string> => {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = (await response.json()) as Partial<IpApiResponse>;

  if (typeof data.ip !== "string" || !data.ip) {
    throw new Error("Invalid API response");
  }

  return data.ip;
};
