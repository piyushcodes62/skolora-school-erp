import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { getPublicSchoolContext } from "@/components/ui/server-context";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy — Skolora School ERP",
  description:
    "How Skolora School ERP collects, secures, stores, and processes student, parent, and teacher records, including payment gateway disclosures.",
};

export default async function PrivacyPage() {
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
                Privacy Policy
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Effective date: December 2026 · Transparent disclosures for{" "}
                {ctx.schoolName} and the Skolora School ERP platform.
              </p>
            </header>

            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  1. Information We Collect
                </h2>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Student, Parent &amp; Teacher Records:</strong>{" "}
                    names, date of birth, gender, class/section, admission or
                    roll numbers, parent phone/WhatsApp number, email address,
                    address, and uploaded admission photographs or supporting
                    documents.
                  </li>
                  <li>
                    <strong>Academic Records:</strong> daily attendance,
                    homework, examination marks, online test attempts, study
                    module progress, and leave requests.
                  </li>
                  <li>
                    <strong>Fee &amp; Payment References:</strong> fee
                    invoices, payment status, amounts, receipt identifiers, and
                    UPI/UTR reference numbers submitted for verification.
                  </li>
                  <li>
                    <strong>Security Audit &amp; Rate-Limit Logs:</strong>{" "}
                    login timestamps, audit events, and IP addresses used
                    strictly for abuse prevention, brute-force protection, and
                    accountability.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  2. How We Use Information
                </h2>
                <p className="mt-2">
                  Collected data is used exclusively to operate school workflows:
                  admissions, academic reporting, public result lookup secured by
                  mandatory date of birth plus registered parent mobile last-4
                  digit verification, fee receipt and student ID card
                  generation, and WhatsApp notifications when enabled by the
                  school.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  3. Security Safeguards
                </h2>
                <p className="mt-2">
                  Skolora protects data using HTTPS encryption in transit,
                  bcrypt password hashing, strict role-based access control
                  (Admin, Teacher, Parent/Student), HTTP-only session cookies,
                  same-origin CSRF validation, distributed rate limiting, and
                  private authenticated file storage for sensitive uploads.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  4. Infrastructure &amp; Service Providers
                </h2>
                <p className="mt-2">
                  To operate reliably, Skolora uses the following service
                  providers strictly as infrastructure processors:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>
                    <strong>Convex</strong> — primary application database and
                    backend functions.
                  </li>
                  <li>
                    <strong>Vercel &amp; Vercel Blob</strong> — web hosting and
                    private document/image storage.
                  </li>
                  <li>
                    <strong>Upstash Redis</strong> — distributed rate limiting
                    and session revocation checks.
                  </li>
                  <li>
                    <strong>Meta WhatsApp Cloud API</strong> — outbound template
                    notifications, used only when configured and enabled by the
                    school.
                  </li>
                </ul>
              </section>

              <section className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
                <h2 className="text-base font-semibold text-slate-900">
                  5. Payment Processing &amp; Future Payment Gateway Integration
                  (Razorpay)
                </h2>
                <p className="mt-2">
                  Currently, school fees on Skolora are settled via
                  school-verified manual UPI/UTR transfers. Skolora stores only
                  transaction reference metadata—such as the UTR number, amount,
                  and receipt verification status.
                </p>
                <p className="mt-2">
                  Skolora plans to integrate third-party PCI-DSS compliant
                  online payment gateways—including <strong>Razorpay</strong>—in
                  the future. When online gateway checkout is enabled, payment
                  credentials such as card details, UPI PINs, or netbanking
                  credentials will be processed directly by Razorpay under
                  Razorpay&apos;s own privacy and security policies and will{" "}
                  <strong>never</strong> be stored on Skolora servers.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-slate-900">
                  6. Data Retention &amp; Privacy Requests
                </h2>
                <p className="mt-2">
                  Academic, attendance, and fee records are retained in
                  accordance with school administrative and legal compliance
                  requirements; withdrawn or alumni students are archived rather
                  than abruptly purged so historical receipts and academic
                  records remain auditable. For privacy questions or data
                  requests, contact{" "}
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
