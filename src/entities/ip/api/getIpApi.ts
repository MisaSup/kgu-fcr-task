interface IpResponse {
  ip: string;
}

function isIpResponse(data: unknown): data is IpResponse {
  return typeof data === "object" && data !== null &&
    "ip" in data && typeof data.ip === "string" && data.ip.trim() !== "";
}

export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json", {
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!isIpResponse(data)) {
    throw new Error("Invalid API response");
  }
  return data.ip;
}
