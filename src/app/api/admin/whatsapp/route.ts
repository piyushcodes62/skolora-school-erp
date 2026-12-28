import { NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { ROLES } from "@/lib/constants";
import { convexInternal, convexQuery } from "@/lib/convex-server";
import { getEnv } from "@/lib/env";

export async function GET(req: Request) {
  const auth = await requireAuth(req, [ROLES.ADMIN]);
  if (!auth.ok) return auth.response;

  const url = new URL(req.url);
  const statusFilter = url.searchParams.get("status")?.trim() || undefined;
  const templateFilter = url.searchParams.get("templateName")?.trim() || undefined;
  const rawLimit = Number(url.searchParams.get("limit") ?? "60");
  const limit = Number.isFinite(rawLimit)
    ? Math.min(Math.max(1, Math.floor(rawLimit)), 200)
    : 60;

  const logs = await convexQuery(convexInternal.dataCore.listWhatsAppLogs, {
    status: statusFilter,
    templateName: templateFilter,
    limit,
  });

  const env = getEnv();
  const whatsappMode =
    env.WHATSAPP_TOKEN.trim() && env.WHATSAPP_PHONE_NUMBER_ID.trim()
      ? ("META_CLOUD" as const)
      : ("SANDBOX" as const);

  return NextResponse.json({
    logs,
    whatsappMode,
    providerMode: whatsappMode,
  });
}
