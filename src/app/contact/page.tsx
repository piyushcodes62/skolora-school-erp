import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Globe, Mail, School } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { getPublicSchoolContext } from "@/components/ui/server-context";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us — Skolora School ERP",
  description:
    "Official support contact details, operating hours, and routing guidance for Skolora School ERP.",
};

export default async function ContactPage() {
  const ctx = await getPublicSchoolContext();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar schoolName={ctx.schoolName} user={ctx.user} />
      <main className="flex-1 py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <header className="border-b border-slate-100 pb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                Support
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Contact Us
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Reach the right team for admissions, portal access, technical
                support, privacy, or billing inquiries.
              </p>
            </header>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-indigo-700">
                  <Mail className="h-4 w-4" />
                  <h2 className="text-sm font-semibold text-slate-900">
                    Official Support Email
                  </h2>
                </div>
                <p className="mt-2 text-sm">
                  <a
                    href="mailto:valthyron045@gmail.com"
                    className="font-medium text-indigo-700 hover:underline break-all"
                  >
                    valthyron045@gmail.com
                  </a>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-indigo-700">
                  <Clock className="h-4 w-4" />
                  <h2 className="text-sm font-semibold text-slate-900">
                    Support Hours
                  </h2>
                </div>
                <p className="mt-2 text-sm text-slate-700">
                  Monday – Saturday
                  <br />
                  9:00 AM – 6:00 PM IST
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-indigo-700">
                  <Globe className="h-4 w-4" />
                  <h2 className="text-sm font-semibold text-slate-900">
                    Operating Jurisdiction
                  </h2>
                </div>
                <p className="mt-2 text-sm text-slate-700">India</p>
              </div>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <section className="rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-2">
                  <School className="h-5 w-5 text-indigo-700" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Parents &amp; Students
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  For admissions, attendance corrections, exam results,
                  password resets, leave requests, or school fee queries, please
                  contact your enrolled school&apos;s administrative or accounts
                  office directly ({ctx.schoolName}).
                </p>
              </section>

              <section className="rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-emerald-700" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Schools &amp; Platform Inquiries
                  </h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  For school onboarding, technical issues, privacy/data
                  requests, or platform billing inquiries, email{" "}
                  <a
                    href="mailto:valthyron045@gmail.com"
                    className="font-medium text-indigo-700 hover:underline"
                  >
                    valthyron045@gmail.com
                  </a>{" "}
                  during support hours.
                </p>
              </section>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-slate-100 pt-6 text-xs text-slate-500">
              <Link href="/terms" className="hover:text-indigo-700 hover:underline">
                Terms &amp; Conditions
              </Link>
              <Link href="/privacy" className="hover:text-indigo-700 hover:underline">
                Privacy Policy
              </Link>
              <Link
                href="/refund-policy"
                className="hover:text-indigo-700 hover:underline"
              >
                Refund &amp; Cancellation Policy
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer schoolName={ctx.schoolName} />
    </div>
  );
}
