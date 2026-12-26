const rawBaseUrl =
  process.env.HEALTH_EAZY_MEETING_SYSTEM_URL ||
  process.env.MEETING_SCHEDULER_BASE_URL ||
  process.env.SCHEDULER_BASE_URL ||
  "https://health-eazy-meeting-system.vercel.app";

export const MEETING_SYSTEM_BASE_URL = rawBaseUrl
  .trim()
  .replace(/^["']|["']$/g, "")
  .replace(/\/+$/, "");

export function getMeetingSystemApiKey(): string {
  const raw =
    process.env.EXTERNAL_BOOKING_API_KEY ||
    process.env.MEETING_SYSTEM_API_KEY ||
    "";
  return raw.trim().replace(/^["']|["']$/g, "");
}

export function getMeetingSystemHeaders(includeContentType = true): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (includeContentType) {
    headers["Content-Type"] = "application/json";
  }

  const apiKey = getMeetingSystemApiKey();
  if (apiKey) {
    headers["x-api-key"] = apiKey;
  }

  return headers;
}

export function normalizeMeetingType(value: unknown): "zoom" | "call" | null {
  if (value === undefined || value === null || String(value).trim() === "") {
    return "zoom";
  }
  const normalized = String(value).trim().toLowerCase();
  if (normalized === "zoom" || normalized === "call") {
    return normalized;
  }
  return null;
}

export async function forwardMeetingSystemPost(
  endpointPath: string,
  payload: unknown,
  fallbackError: string
): Promise<Response> {
  try {
    const upstreamRes = await fetch(`${MEETING_SYSTEM_BASE_URL}${endpointPath}`, {
      method: "POST",
      cache: "no-store",
      headers: getMeetingSystemHeaders(true),
      body: JSON.stringify(payload),
    });

    const data = await upstreamRes.json().catch(() => null);

    if (!data) {
      return Response.json(
        { success: false, error: fallbackError },
        { status: upstreamRes.status || 502 }
      );
    }

    return Response.json(data, {
      status: upstreamRes.status,
      headers: { "Cache-Control": "no-store, max-age=0" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : fallbackError;
    return Response.json({ success: false, error: message }, { status: 502 });
  }
}
