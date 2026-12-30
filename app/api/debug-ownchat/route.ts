export const dynamic = "force-dynamic";

import {
  sendL1RegistrationSuccessNotification,
  sendL1UserDroppedNotification,
  sendL1RegistrationSuccessNotifier,
  sendL1RegistrationDroppedNotification,
  sendL1RegistrationFailedNotification,
  notifyTeamL1Success,
  notifyTeamL1Dropped,
  notifyTeamL1Failed,
  getNotifyTeamNumbers,
  formatISTDateTime,
} from "@/backend/src/utils/ownchat";
import { WEBINAR_CONFIG } from "@/backend/src/config/webinar.config";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || searchParams.get("template") || "preview";
  const phone = searchParams.get("phone") || searchParams.get("mobile");
  const name = searchParams.get("name") || "Test Participant";
  const contact = searchParams.get("contact") || phone || "9876543210";
  const amount = searchParams.get("amount") || "1499";
  const paymentId = searchParams.get("paymentId") || `pay_test_${Date.now().toString().slice(-6)}`;
  const reason = searchParams.get("reason") || "Payment window was dismissed before completing transaction";
  const send = searchParams.get("send") === "true" || searchParams.get("action") === "send";

  const configuredTeam = getNotifyTeamNumbers();
  const currentIST = formatISTDateTime();

  // If no send flag or phone, return an informative diagnostic overview
  if (!send && !phone && type === "preview") {
    return Response.json({
      status: "online",
      description: "HealthEazy OwnChat L1 WhatsApp Template Diagnostic & Testing API",
      currentISTTime: currentIST,
      webinarConfigTeamNumbers: (((WEBINAR_CONFIG as unknown) as Record<string, unknown>).notifyTeam || []),
      resolvedNotifyTeamNumbers: configuredTeam,
      availableTestEndpoints: {
        test_user_success: `/api/debug-ownchat?type=user_success&phone=9876543210&send=true`,
        test_user_dropped: `/api/debug-ownchat?type=user_dropped&phone=9876543210&send=true`,
        test_single_team_success: `/api/debug-ownchat?type=single_team_success&phone=9876543210&send=true`,
        test_single_team_dropped: `/api/debug-ownchat?type=team_dropped&phone=9876543210&send=true`,
        test_single_team_failed: `/api/debug-ownchat?type=team_failed&phone=9876543210&send=true`,
        test_broadcast_team_success: `/api/debug-ownchat?type=team_success&send=true`,
        test_broadcast_team_dropped: `/api/debug-ownchat?type=team_dropped&send=true`,
        test_broadcast_team_failed: `/api/debug-ownchat?type=team_failed&send=true`,
      },
      templatesSummary: {
        user_templates: {
          l1_registration_success: {
            target: "Registered Participant (Customer Success)",
            category: "UTILITY",
            language: "en_US",
            variables: ["{{1}} Name", "{{2}} Payment ID", "{{3}} Amount (1499)", "{{4}} Support Contact (+91 80566 53254)"],
          },
          l1_registration_dropped: {
            target: "Registered Participant (Customer Dropped / Incomplete)",
            category: "UTILITY / MARKETING",
            language: "en_US",
            variables: ["{{1}} Name", "{{2}} Order ID / Reference", "{{3}} Resume Link", "{{4}} Support Contact (+91 80566 53254)"],
          },
        },
        team_templates: {
          l1_registration_success_notifier: {
            target: "Internal Team Numbers (WEBINAR_CONFIG.notifyTeam)",
            category: "UTILITY",
            language: "en_US",
            variables: ["{{1}} Name", "{{2}} Contact", "{{3}} Amount Paid", "{{4}} Payment ID", "{{5}} Paid At"],
          },
          l1_registration_dropped_notifier: {
            target: "Internal Team Numbers (WEBINAR_CONFIG.notifyTeam)",
            category: "UTILITY",
            language: "en_US",
            variables: ["{{1}} Name", "{{2}} Contact", "{{3}} Dropped At", "{{4}} Assumed Reason"],
          },
          l1_registration_failed_notifier: {
            target: "Internal Team Numbers (WEBINAR_CONFIG.notifyTeam)",
            category: "UTILITY",
            language: "en_US",
            variables: ["{{1}} Name", "{{2}} Contact", "{{3}} Amount", "{{4}} Time", "{{5}} Failed Reason (Assumed)"],
          },
        },
      },
    });
  }

  // ── 1. Single Phone Test Dispatches ───────────────────────────────────────
  if (phone) {
    if (type === "user_success" || type === "l1_success") {
      const result = await sendL1RegistrationSuccessNotification({
        phone,
        name,
        paymentId,
        amount,
      });
      return Response.json({ mode: "test_user_success", template: "l1_registration_success", targetPhone: phone, result });
    }

    if (type === "user_dropped" || type === "user_failed" || type === "l1_user_dropped") {
      const result = await sendL1UserDroppedNotification({
        phone,
        name,
        amount,
        reason,
      });
      return Response.json({ mode: "test_user_dropped", template: "l1_registration_dropped", targetPhone: phone, result });
    }

    if (type === "single_team_success") {
      const result = await sendL1RegistrationSuccessNotifier({
        phone,
        name,
        contact,
        amount,
        paymentId,
        paidAt: currentIST,
      });
      return Response.json({ mode: "single_team_success", template: "l1_registration_success_notifier", targetPhone: phone, result });
    }

    if (type.includes("dropped")) {
      const result = await sendL1RegistrationDroppedNotification({
        phone,
        name,
        contact,
        droppedAt: currentIST,
        reason,
      });
      return Response.json({ mode: "single_test_dropped", template: "l1_registration_dropped_notifier", targetPhone: phone, result });
    }

    if (type.includes("failed")) {
      const result = await sendL1RegistrationFailedNotification({
        phone,
        name,
        contact,
        amount,
        time: currentIST,
        reason,
      });
      return Response.json({ mode: "single_test_failed", template: "l1_registration_failed_notifier", targetPhone: phone, result });
    }
  }

  // ── 2. Team Broadcast Dispatches ─────────────────────────────────────────
  if (type === "team_success" || type.includes("success")) {
    const result = await notifyTeamL1Success({
      name,
      phone: contact,
      paymentId,
      amount,
      paidAt: currentIST,
    });
    return Response.json({ mode: "broadcast_team_success", template: "l1_registration_success_notifier", teamNumbers: configuredTeam, result });
  }

  if (type === "team_dropped" || type.includes("dropped")) {
    const result = await notifyTeamL1Dropped({
      name,
      phone: contact,
      droppedAt: currentIST,
      reason,
    });
    return Response.json({ mode: "broadcast_team_dropped", template: "l1_registration_dropped_notifier", teamNumbers: configuredTeam, result });
  }

  if (type === "team_failed" || type.includes("failed")) {
    const result = await notifyTeamL1Failed({
      name,
      phone: contact,
      amount,
      time: currentIST,
      reason,
    });
    return Response.json({ mode: "broadcast_team_failed", template: "l1_registration_failed_notifier", teamNumbers: configuredTeam, result });
  }

  return Response.json({
    status: "unknown_test_type",
    hint: "Use ?type=user_success | team_success | team_dropped | team_failed",
  });
}
