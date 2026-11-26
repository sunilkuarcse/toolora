
import { Link } from 'react-router-dom'
import { FileText, ArrowLeft } from 'lucide-react'

function TermsConditions() {
  const lastUpdated = 'November 2026'

  return (
    <main className="min-h-screen overflow-hidden bg-slate-50 px-4 py-10 sm:px-6 sm:py-14 md:py-16 dark:bg-slate-950">
      <div className="mx-auto w-full max-w-4xl min-w-0">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 sm:mb-8 dark:text-indigo-400"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-8 sm:mb-10">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl dark:bg-indigo-500/10 dark:text-indigo-400">
            <FileText size={26} />
          </div>

          <h1 className="break-words text-3xl font-bold leading-tight text-slate-900 sm:text-4xl dark:text-white">
            Terms & Conditions
          </h1>

          <p className="mt-3 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            Last updated: {lastUpdated}
          </p>

          <p className="mt-4 text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base dark:text-slate-400">
            These Terms & Conditions describe the proposed rules for accessing
            and using Toolora. By using the platform, you agree to the terms
            that apply to the services made available to you.
          </p>
        </div>

        <div className="min-w-0 space-y-7 rounded-xl border border-slate-200 bg-white p-5 sm:space-y-8 sm:rounded-2xl sm:p-7 md:p-10 dark:border-slate-800 dark:bg-slate-900">
          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              1. About Toolora
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora is an online platform intended to provide PDF, image,
              text, calculator, and productivity tools through a single
              website.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              2. Eligibility and Accounts
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              You must provide accurate information when creating an account.
              You are responsible for keeping your login credentials secure
              and for activity carried out through your account.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              3. Acceptable Use
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              You agree not to:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600 sm:pl-6 sm:text-base dark:text-slate-400">
              <li>Use Toolora for unlawful activities.</li>
              <li>Upload malicious files or harmful content.</li>
              <li>Attempt to disrupt or damage the platform.</li>
              <li>Attempt unauthorised access to accounts or systems.</li>
              <li>Abuse usage limits or attempt to bypass platform controls.</li>
            </ul>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              4. Free and Premium Plans
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Toolora is planned to offer free and paid subscription plans.
              Current planned limits are:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-600 sm:pl-6 sm:text-base dark:text-slate-400">
              <li>Guest users: up to 3 eligible tool uses per day.</li>
              <li>Registered Free users: up to 5 eligible tool uses per day.</li>
              <li>Premium users: up to 200 eligible tool uses per month.</li>
            </ul>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Planned Premium pricing is ₹49 per month or ₹499 per year.
              The applicable price, billing period, features, and limits will
              be displayed before a purchase is completed.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              5. Payments and Subscriptions
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Paid features will be available only after the payment system
              is implemented. Payment processing, renewals, cancellations,
              refunds, and applicable taxes will be governed by the final
              checkout terms and refund policy presented to users.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              6. Uploaded Files and User Content
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              You are responsible for ensuring that you have the right to
              upload and process files. Do not upload content that violates
              applicable laws or another person's rights.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              File processing, storage, retention, and deletion rules will
              be explained in the applicable tool information and Privacy
              Policy once implemented.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              7. Intellectual Property
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              The Toolora name, branding, website design, and original
              platform materials may be protected by intellectual property
              laws. You may not copy or commercially exploit these materials
              without appropriate permission.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              8. Service Availability
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We aim to make Toolora available and reliable, but uninterrupted
              access cannot be guaranteed. Features may be updated, changed,
              suspended, or discontinued as the platform develops.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              9. Disclaimer and Limitation of Liability
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              Tool results should be reviewed before being used for important
              decisions. To the extent permitted by applicable law, Toolora
              does not guarantee that every result will be error-free or
              suitable for every purpose. Any final limitation of liability
              must be reviewed for legal compliance.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              10. Changes to These Terms
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              We may revise these Terms as the platform evolves. Updated
              terms will be published on this page with a revised date.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              11. Governing Law
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              The governing law and dispute-resolution provisions will be
              specified in the final terms after appropriate legal review.
            </p>
          </section>

          <section className="min-w-0">
            <h2 className="break-words text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
              12. Contact Us
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-400">
              For questions about these Terms & Conditions, please contact
              us through our contact page.
            </p>
            <Link
              to="/contact"
              className="mt-3 inline-block break-words text-sm font-semibold text-indigo-600 hover:underline sm:text-base dark:text-indigo-400"
            >
              Contact Toolora
            </Link>
          </section>
        </div>

        <p className="mt-5 break-words text-xs leading-6 text-slate-500 sm:mt-6 sm:text-sm dark:text-slate-400">
          Important: This is a development draft, not a final legal
          agreement. Have it reviewed by a qualified legal professional
          before publishing or accepting subscriptions.
        </p>
      </div>
    </main>
  )
}

export default TermsConditions
