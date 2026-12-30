import Razorpay from "razorpay";
import { getNextBookingId } from "@/backend/src/utils/googleSheets";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const rawKeyId =
      process.env.RAZORPAY_API_KEY_ID ||
      process.env.RAZORPAY_KEY_ID ||
      process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
      process.env.NEXT_PUBLIC_RAZORPAY_API_KEY_ID;

    const rawKeySecret =
      process.env.RAZORPAY_KEY_SECRET ||
      process.env.RAZORPAY_SECRET ||
      process.env.RAZORPAY_API_KEY_SECRET ||
      process.env.RAZORPAY_API_SECRET;

    const keyId = rawKeyId?.trim().replace(/^["']|["']$/g, "");
    const keySecret = rawKeySecret?.trim().replace(/^["']|["']$/g, "");

    if (!keyId || !keySecret) {
      console.error(
        `[Razorpay] Missing credentials. keyId: ${keyId ? "present" : "MISSING"}, keySecret: ${keySecret ? "present" : "MISSING"}. Checked: RAZORPAY_API_KEY_ID, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_SECRET.`
      );
      return Response.json(
        {
          error: `Razorpay credentials missing on server (${!keyId ? "Key ID missing" : ""}${!keyId && !keySecret ? ", " : ""}${!keySecret ? "Key Secret missing" : ""}). Please verify environment variables in Vercel / .env.local and Redeploy.`,
        },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const body = await request.json();
    const {
      amount = 99,
      name,
      age,
      location,
      phone,
      countryCode,
      allowInternational = false,
      email,
      profession,
      campaign,
    } = body;

    if (!name || !String(name).trim()) {
      return Response.json(
        { error: "Name is required" },
        { status: 400 }
      );
    }

    const rawPhoneStr = String(phone || "").trim();
    const isIntlPhone =
      Boolean(allowInternational) &&
      ((countryCode && countryCode !== "+91") ||
        (rawPhoneStr.startsWith("+") && !rawPhoneStr.startsWith("+91")));

    let normalizedPhoneForNotes = rawPhoneStr;
    if (isIntlPhone) {
      const codeDigits = String(countryCode || "").replace(/\D/g, "");
      const allDigits = rawPhoneStr.replace(/\D/g, "");
      const localDigits =
        codeDigits && allDigits.startsWith(codeDigits)
          ? allDigits.slice(codeDigits.length)
          : allDigits;
      if (!localDigits || !/^\d{6,15}$/.test(localDigits)) {
        return Response.json(
          { error: "Valid international mobile number (6-15 digits) is required" },
          { status: 400 }
        );
      }
      normalizedPhoneForNotes = rawPhoneStr.startsWith("+")
        ? `+${allDigits}`
        : `+${codeDigits}${localDigits}`;
    } else {
      const cleanPhone = rawPhoneStr.replace(/\D/g, "").slice(-10);
      if (!cleanPhone || !/^[6-9]\d{9}$/.test(cleanPhone)) {
        return Response.json(
          { error: "Valid 10-digit mobile number starting with 6-9 is required" },
          { status: 400 }
        );
      }
      normalizedPhoneForNotes = cleanPhone;
    }

    if (age !== undefined && String(age).trim() !== "") {
      const ageNum = Number(age);
      if (isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum <= 0 || ageNum >= 120) {
        return Response.json(
          { error: "Age must be a valid integer between 1 and 119" },
          { status: 400 }
        );
      }
    }

    // Generate sequential booking ID (HE1622, HE1623...) from Sheet
    const bookingId = await getNextBookingId();

    const options = {
      amount: (amount || 99) * 100, // Razorpay expects amount in paise (9900 paise = ₹99)
      currency: "INR",
      receipt: `he_mcl_${Date.now()}`,
      notes: {
        name: name || "",
        phone: normalizedPhoneForNotes,
        email: email || "",
        age: age ? String(age) : "",
        location: location || "",
        profession: profession || "",
        bookingId,
        campaign: (campaign || "Direct").trim(),
        purpose: "HealthEazy Masterclass Registration",
      },
    };

    const order = await razorpay.orders.create(options);

    console.log(`[Create Order] Order ${order.id} created for ${name} (${phone}) [Campaign: ${(campaign || "Direct").trim()}] — Booking: ${bookingId}`);

    return Response.json(
      {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId,
        bookingId, // Return to frontend so it can show confirmation immediately
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Razorpay] Failed to create order:", error);
    return Response.json(
      {
        error: "Failed to create payment order",
        details:
          error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
