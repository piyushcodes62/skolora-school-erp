import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { getPublicSchoolContext } from "@/components/ui/server-context";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions — Skolora School ERP",
  description:
    "Terms and conditions governing the use of the Skolora School ERP platform by schools, administrators, teachers, parents, and students.",
};

export default async function TermsPage() {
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
                Terms &amp; Conditions
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Effective date: December 2026 · Applicable to{" "}
                {ctx.schoolName} and the Skolora School ERP platform.
              </p>
            </header>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  1. Platform Scope
                </h2>
                <p className="mt-2">
                  Skolora School ERP is an educational institution management
                  platform provided for authorized school administrators,
                  teachers, parents, and students. It supports online
                  admissions, attendance tracking, homework, timetables,
                  examinations, result lookup, notices, and school fee records.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  2. Accounts &amp; Credential Confidentiality
                </h2>
                <p className="mt-2">
                  Users are responsible for keeping their login credentials
                  confidential and for all activity conducted under their
                  account. Temporary passwords issued during onboarding must be
                  changed upon first sign-in. Suspected unauthorized access must
                  be reported promptly to the school administrator.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  3. Accuracy of Submitted Records
                </h2>
                <p className="mt-2">
                  Applicants, parents, and authorized staff must submit
                  accurate, complete, and lawful information—including admission
                  details, supporting documents, contact numbers, and academic
                  records. Schools reserve the right to verify or reject
                  incomplete or inaccurate submissions.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  4. Fee Settlement Responsibility
                </h2>
                <p className="mt-2">
                  All admission, tuition, and school fees are payable directly
                  to the respective educational institution through its
                  authorized payment channels. Payment references submitted for
                  manual UPI/UTR verification remain subject to verification by
                  the school accounts office before receipts or final admission
                  confirmations are issued.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  5. Prohibited Misuse
                </h2>
                <p className="mt-2">
                  You agree not to attempt unauthorized access to accounts or
                  other students&apos; records, automate scraping or enumeration
                  of school IDs or results, upload malicious files, bypass rate
                  limits or security controls, or interfere with platform
                  operations.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  6. Service Availability &amp; Limitation of Liability
                </h2>
                <p className="mt-2">
                  We strive to maintain reliable access to Skolora School ERP,
                  though uninterrupted availability cannot be guaranteed during
                  scheduled maintenance, third-party outages, or force majeure
                  events. To the extent permitted by applicable law, Skolora is
                  not liable for indirect, incidental, or consequential damages
                  arising from platform use or institutional fee/academic
                  decisions made by the enrolled school.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  7. Governing Law
                </h2>
                <p className="mt-2">
                  These terms are governed by the laws of India. Any disputes
                  arising in connection with the use of the platform shall be
                  subject to the competent courts in India.
                </p>
              </section>

              <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h2 className="text-sm font-semibold text-slate-900">
                  Contact Information
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  For questions regarding these Terms &amp; Conditions, email{" "}
                  <a
                    href="mailto:valthyron045@gmail.com"
                    className="font-medium text-indigo-700 hover:underline"
                  >
                    valthyron045@gmail.com
                  </a>{" "}
                  or visit our{" "}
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
