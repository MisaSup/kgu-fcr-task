export async function getIpApi(): Promise<string> {
  const response = await fetch('https://api.ipify.org?format=json', {
    signal: AbortSignal.timeout(10000),
    cache: 'no-store'
  });
  if (!response.ok) throw new Error('IP request failed');
  const data: unknown = await response.json();
  if (!data || typeof data !== 'object' || !('ip' in data) ||
      typeof data.ip !== 'string' || !data.ip.trim()) {
    throw new Error('Invalid IP response');
  }
  return data.ip;
}
