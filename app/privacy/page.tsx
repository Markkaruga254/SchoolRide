
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy notice | SchoolRide",
  description: "How SchoolRide handles information submitted to its waitlist.",
};

export default function PrivacyPage() {
  return (
    <main className="w pad min-h-screen">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm font-semibold underline underline-offset-4"
        >
          ← Back to SchoolRide
        </Link>

        <p className="k-pill mt-8">Your information matters</p>

        <h1 className="mt-4">Privacy notice</h1>

        <p className="mt-3 text-sm" style={{ color: "var(--mut)" }}>
          Last updated: 29 November 2026
        </p>

        <div
          className="mt-8 space-y-7 leading-relaxed"
          style={{ color: "var(--mut)" }}
        >
          <section>
            <h2>Who is responsible for your information?</h2>
            <p>
              SchoolRide is responsible for the information submitted through
              this waitlist. Before public launch, this notice must be updated
              with the operating entity&apos;s full legal name and a working
              privacy contact.
            </p>
          </section>

          <section>
            <h2>What we collect</h2>
            <p>
              When you join the waitlist, we collect your WhatsApp phone number,
              estate or area, school (if supplied), your role (parent or
              guardian, driver, or school), and the date and time of your
              consent and submission. Please do not submit children&apos;s
              names, ages, health information, or other sensitive information
              through this form.
            </p>
          </section>

          <section>
            <h2>Why we use it</h2>
            <p>
              We use these details to manage the SchoolRide waitlist, understand
              interest in areas around Mombasa, and contact you about pilot
              routes and service availability. We do not sell waitlist
              information.
            </p>
          </section>

          <section>
            <h2>Storage and sharing</h2>
            <p>
              Waitlist records are stored in a hosted database provided by
              Supabase. Access is restricted to SchoolRide&apos;s authorised
              server-side systems and personnel who need it to operate the
              waitlist. We do not make the waitlist publicly browsable.
            </p>
          </section>

          <section>
            <h2>Retention and your choices</h2>
            <p>
              We intend to keep waitlist information only for as long as it is
              needed for the purposes above, or as required by law. You may ask
              about your information, request correction or deletion, or
              withdraw consent. A working privacy contact must be published
              here before launch so you can exercise these rights.
            </p>
          </section>

          <section>
            <h2>Kenyan data protection rights</h2>
            <p>
              We aim to handle personal data in line with applicable Kenyan
              data protection law, including the Data Protection Act, 2019.
              This short notice is not a substitute for a final legal review.
              The operating entity, lawful basis, retention period, contact
              details, and any cross-border processing arrangements must be
              confirmed before the waitlist is publicly launched.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
