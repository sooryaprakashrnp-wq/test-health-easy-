interface UserData {

  email?: string;

  phone?: string;

  clientIpAddress?: string;

  clientUserAgent?: string;

  fbc?: string;

  fbp?: string;
}

interface CustomData {

  currency?: string;

  value?: number;

  contentName?: string;

  contentCategory?: string;
}

interface ServerEventPayload {

  eventName: string;

  eventId: string;

  sourceUrl: string;

  userData: UserData;

  customData?: CustomData;

  testEventCode?: string;
}

async function sha256Hash(value: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(value.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function sendServerEvent(
  payload: ServerEventPayload
): Promise<{ success: boolean; error?: string }> {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const accessToken = process.env.META_CONVERSIONS_API_TOKEN;

  if (
    !pixelId ||
    !accessToken ||
    pixelId.includes("your_meta_pixel") ||
    accessToken.includes("your_conversions_api")
  ) {

    return { success: false, error: "Meta CAPI not configured" };
  }

  try {

    const hashedUserData: Record<string, string | string[]> = {};

    if (payload.userData.email) {
      hashedUserData.em = [await sha256Hash(payload.userData.email)];
    }
    if (payload.userData.phone) {

      const normalizedPhone = `91${payload.userData.phone
        .replace(/\D/g, "")
        .slice(-10)}`;
      hashedUserData.ph = [await sha256Hash(normalizedPhone)];
    }
    if (payload.userData.clientIpAddress) {
      hashedUserData.client_ip_address = payload.userData.clientIpAddress;
    }
    if (payload.userData.clientUserAgent) {
      hashedUserData.client_user_agent = payload.userData.clientUserAgent;
    }
    if (payload.userData.fbc) {
      hashedUserData.fbc = payload.userData.fbc;
    }
    if (payload.userData.fbp) {
      hashedUserData.fbp = payload.userData.fbp;
    }

    const eventData = {
      event_name: payload.eventName,
      event_time: Math.floor(Date.now() / 1000),
      event_id: payload.eventId,
      event_source_url: payload.sourceUrl,
      action_source: "website",
      user_data: hashedUserData,
      ...(payload.customData && { custom_data: payload.customData }),
    };

    const testCode =
      payload.testEventCode || process.env.META_TEST_EVENT_CODE;

    const requestBody: Record<string, unknown> = {
      data: [eventData],
    };
    if (testCode) {
      requestBody.test_event_code = testCode;
    }

    const response = await fetch(
      `https://graph.facebook.com/v20.0/${pixelId}/events?access_token=${accessToken}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      }
    );

    if (!response.ok) {
      const errorBody = await response.text();
      console.error("[Meta CAPI] API error:", response.status, errorBody);
      return {
        success: false,
        error: `Meta CAPI returned ${response.status}`,
      };
    }

    const result = await response.json();
    console.log("[Meta CAPI] Server event sent successfully:", result);
    return { success: true };
  } catch (error) {
    console.error("[Meta CAPI] Failed to send server event:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}
