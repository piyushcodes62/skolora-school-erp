import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { getPublicSchoolContext } from "@/components/ui/server-context";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — Skolora School ERP",
  description:
    "Fee cancellation, duplicate payment reconciliation, and refund processing policy for Skolora School ERP.",
};

export default async function RefundPolicyPage() {
  const ctx = await getPublicSchoolContext();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar schoolName={ctx.schoolName} user={ctx.user} />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <header className="border-b border-slate-100 pb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                Legal
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Refund &amp; Cancellation Policy
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Effective date: December 2026 · Applicable to fee collections
                recorded via {ctx.schoolName} on Skolora School ERP.
              </p>
            </header>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  1. Collection on Behalf of the Enrolled School
                </h2>
                <p className="mt-2">
                  Admission, tuition, and other educational fees managed through
                  Skolora School ERP are collected strictly on behalf of the
                  enrolled educational institution ({ctx.schoolName}). Skolora is
                  the software platform facilitating record-keeping and receipt
                  generation.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  2. Fee Cancellations &amp; Refunds
                </h2>
                <p className="mt-2">
                  Eligibility for admission cancellations, fee waivers, or
                  refunds is governed by the respective school&apos;s official
                  fee and admission policy. Once verified and receipted,
                  admission and tuition fees are generally non-refundable unless
                  explicitly approved by the school administration.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  3. Duplicate or Failed Payment Reconciliation
                </h2>
                <p className="mt-2">
                  If you encounter a duplicate debit, incorrect transfer amount,
                  or a payment deducted without an updated receipt status,
                  submit a reconciliation request to the school accounts office
                  or email{" "}
                  <a
                    href="mailto:valthyron045@gmail.com"
                    className="font-medium text-indigo-700 hover:underline"
                  >
                    valthyron045@gmail.com
                  </a>{" "}
                  with the student name/School ID, payment date, amount, and
                  UPI/UTR transaction reference number.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  4. Refund Processing Timeline
                </h2>
                <p className="mt-2">
                  Once a refund is verified and approved by the school accounts
                  office, the refund amount will be processed back to the
                  original payment source within <strong>5–7 business days</strong>
                  , subject to bank or payment-provider settlement timelines.
                </p>
              </section>

              <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  Need Help?
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  For refund or reconciliation assistance, email{" "}
                  <a
                    href="mailto:valthyron045@gmail.com"
                    className="font-medium text-indigo-700 hover:underline"
                  >
                    valthyron045@gmail.com
                  </a>{" "}
                  or view support hours on our{" "}
                  <Link
                    href="/contact"
                    className="font-medium text-indigo-700 hover:underline"
                  >
                    Contact Us
                  </Link>{" "}
                  page.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer schoolName={ctx.schoolName} />
    </div>
  );
}
