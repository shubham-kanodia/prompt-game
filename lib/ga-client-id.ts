// Extract the GA4 client id from a raw cookie string. `_ga=GA1.1.1234567890.1700000000`
// -> `1234567890.1700000000`. Kept dependency-free so both the client analytics
// module and the server verify route can import it without pulling in browser code.
export function parseGaClientId(cookieHeader: string): string | undefined {
  const match = cookieHeader.match(/(?:^|;\s*)_ga=([^;]+)/);
  if (!match) return undefined;
  // GA1.<version>.<clientId1>.<clientId2> -> keep the last two dot-parts.
  const parts = match[1].split(".");
  if (parts.length < 4) return undefined;
  return `${parts[parts.length - 2]}.${parts[parts.length - 1]}`;
}
