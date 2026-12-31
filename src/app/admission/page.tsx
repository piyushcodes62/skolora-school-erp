import React from "react";
import { headers } from "next/headers";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { getPublicSchoolContext } from "@/components/ui/server-context";
import { convexInternal, convexQuery } from "@/lib/convex-server";
import { isDemoPaymentsEnabled } from "@/lib/env";
import { AdmissionFlow } from "./AdmissionFlow";

export const dynamic = "force-dynamic";

export default async function AdmissionPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const [{ id }, ctx, classes, hdrs] = await Promise.all([
    searchParams,
    getPublicSchoolContext(),
    convexQuery(convexInternal.dataCore.getPublicClassesList, {}),
    headers(),
  ]);

  const demoPaymentsEnabled = isDemoPaymentsEnabled();
  const nonce = hdrs.get("x-nonce") ?? undefined;
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar schoolName={ctx.schoolName} user={ctx.user} />
      <main className="flex-1">
        <AdmissionFlow
          initialClasses={classes}
          demoPaymentsEnabled={demoPaymentsEnabled}
          initialApplicationId={typeof id === "string" && id.trim() ? id.trim() : null}
          schoolName={ctx.schoolName}
          turnstileSiteKey={turnstileSiteKey}
          nonce={nonce}
        />
      </main>
      <Footer schoolName={ctx.schoolName} />
    </div>
  );
}
