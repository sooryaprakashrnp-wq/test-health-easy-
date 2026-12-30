# HealthEazy — Meta Ads Agency Handover & Tracking Specification

This document is prepared for the **Digital Marketing / Meta Ads Agency** managing HealthEazy's ad campaigns.

---

## 1. Tracking Architecture Overview

HealthEazy implements **Redundant Hybrid Tracking**:
1. **Client-Side:** Meta Pixel (`fbq`) loaded via Next.js Script component.
2. **Server-Side:** Meta Conversions API (CAPI) using Graph API `v20.0`.
3. **Deduplication:** Every matched client and server event shares a unique `event_id`. Meta automatically deduplicates these so no conversion is counted twice.
4. **Event Match Quality (EMQ):** Maximized with 6 user match parameters:
   - `em` (SHA-256 hashed lowercase email)
   - `ph` (SHA-256 hashed phone with +91 country code)
   - `client_ip_address` (extracted from request headers)
   - `client_user_agent` (browser user agent string)
   - `fbp` (Facebook browser ID cookie)
   - `fbc` (Facebook click ID cookie generated from `fbclid`)

---

## 2. Complete Conversion Funnel Events

| Funnel Step | Meta Event Name | Trigger Location | Client / Server | Key Parameters |
|---|---|---|---|---|
| **Step 1** | `PageView` | Root layout on every page visit | Browser (`fbq`) | URL, User Agent |
| **Step 2** | `ViewContent` | When Masterclass section is visible (30% viewport) | Browser (`fbq`) | `content_name`: 'Masterclass Registration Section', `content_category`: 'Health & Wellness' |
| **Step 3** | `InitiateCheckout` | When user clicks "Register Now / Pay ₹99" CTA button | Browser (`fbq`) | `content_name`: 'Masterclass Registration Pass', `value`: 99, `currency`: 'INR' |
| **Step 4** | `Lead` | When user fills the registration form and clicks Proceed to Pay | Browser (`fbq`) | `content_name`: 'Masterclass Registration', `value`: 99, `currency`: 'INR', `eventID`: `lead_{id}` |
| **Step 5** | `Purchase` | When Razorpay payment is verified successfully | **Both** (Browser + Server CAPI) | `value`: 99, `currency`: 'INR', `content_name`: 'HealthEazy Masterclass Registration', `eventID`: `purchase_{id}` |

---

## 3. What the Agency Needs to Provide

Please provide the following 3 values to paste into `.env.local`:

```env
# 1. Meta Pixel ID (From Events Manager > Data Sources)
NEXT_PUBLIC_META_PIXEL_ID=1234567890123456

# 2. Conversions API Access Token (From Events Manager > Settings > Conversions API > Generate Access Token)
META_CONVERSIONS_API_TOKEN=EAA...

# 3. Domain Verification Code (From Business Manager > Brand Safety > Domains > Verify with Meta tag)
NEXT_PUBLIC_META_DOMAIN_VERIFICATION=your_meta_tag_verification_code_here
```

### Optional: Test Event Code for Real-Time Validation
```env
# In Meta Events Manager > Data Sources > Test Events > Server Events tab:
META_TEST_EVENT_CODE=TEST12345
```
*(Remove or comment out in production)*

---

## 4. Domain Verification

Domain verification is built into Next.js metadata. When `NEXT_PUBLIC_META_DOMAIN_VERIFICATION` is set, the website automatically outputs:
```html
<meta name="facebook-domain-verification" content="your_meta_tag_verification_code_here" />
```
In Meta Business Manager:
1. Go to **Business Settings** → **Brand Safety and Suitability** → **Domains**.
2. Add `healtheazy.in`.
3. Choose **Add a meta-tag to your HTML source code**.
4. Copy the code string and set `NEXT_PUBLIC_META_DOMAIN_VERIFICATION`.
5. Click **Verify Domain**.

---

## 5. Recommended Meta Ads Campaigns & Audiences

### Suggested Custom Audiences:
1. **Website Visitors (30 Days):** All `PageView` users.
2. **Masterclass Intenders:** Users with `ViewContent` or `InitiateCheckout` who did not `Purchase` (Retargeting pool).
3. **Registered Leads:** Users who reached `Lead` but abandoned before Razorpay completion (High-intent retargeting).
4. **Masterclass Buyers:** `Purchase` event (Exclude from prospecting ads, add to Upsell / Remission consultation campaigns).
5. **1% - 3% Lookalike Audience (LAL):** Based on the `Purchase` event once 50-100 registrations are achieved.

---

## 6. How to Verify Tracking

1. **Browser Pixel:** Install the **Meta Pixel Helper** Chrome extension.
   - Visit the site → verify `PageView` green check.
   - Scroll to Masterclass → verify `ViewContent`.
   - Click Register CTA → verify `InitiateCheckout`.
   - Fill form & submit → verify `Lead`.
   - Complete Razorpay test payment → verify `Purchase` with `value: 99` and `currency: INR`.

2. **Server-side Conversions API:**
   - Open **Meta Events Manager** → **Test Events**.
   - If using `META_TEST_EVENT_CODE`, server events will appear live with `Action Source: Website (Server)` and shared `event_id` deduplication icon.
