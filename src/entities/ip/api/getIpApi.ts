export async function getIpApi(): Promise<string> {
  const response = await fetch("https://api.ipify.org?format=json", {
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`ipify: HTTP ${response.status}`);
  }

  const data: unknown = await response.json();
  if (
    typeof data !== "object" || data === null || !("ip" in data) ||
    typeof data.ip !== "string" || !data.ip.trim()
  ) {
    throw new Error("В ответе ipify нет адреса");
  }

  return data.ip.trim();
}
