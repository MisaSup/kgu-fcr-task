interface IpifyResponse {
  ip: string;
}

const IPIFY_URL = "https://api.ipify.org?format=json";

export async function getIpApi(): Promise<string> {
  const response = await fetch(IPIFY_URL);

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = (await response.json()) as Partial<IpifyResponse>;

  if (typeof data.ip !== "string" || data.ip.trim().length === 0) {
    throw new Error("Unexpected response format from IP service");
  }

  return data.ip;
}
