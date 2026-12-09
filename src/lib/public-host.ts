/** Same public-host guard the share-card injector uses for og:image. */
export function publicAppHost(hostHeader: string | undefined | null): string {
  const host = String(hostHeader ?? "")
    .split(",")[0]
    .trim()
    .split(":")[0]
    .toLowerCase();
  if (!host || !/^[a-z0-9.-]+$/.test(host) || !host.includes(".")) return "";
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host)) return "";
  if (
    host === "vercel.app" ||
    host.endsWith(".vercel.app") ||
    host === "vercel.com" ||
    host.endsWith(".vercel.com")
  ) {
    return "";
  }
  return host;
}

export async function resolveShareHost(): Promise<string> {
  const fromEnv = publicAppHost(import.meta.env.VITE_PUBLIC_HOSTNAME);
  if (fromEnv) return fromEnv;
  if (import.meta.env.SSR) {
    try {
      const { getRequest } = await import("@tanstack/react-start/server");
      const request = getRequest();
      const forwarded = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
      return publicAppHost(forwarded);
    } catch {
      return "";
    }
  }
  if (typeof window === "undefined") return "";
  return publicAppHost(window.location.host);
}
