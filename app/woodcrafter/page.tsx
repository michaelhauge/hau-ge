import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Woodcrafter",
  description:
    "Private personal productivity and file archival utilities operated by Michael L. Hauge.",
};

const CONTACT_EMAIL = "michael@pertamapartners.com";

export default function WoodcrafterPage() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted">
          Personal Utility
        </p>
        <h1 className="text-balance">Woodcrafter</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Woodcrafter is a private set of personal productivity, writing, and
          file archival utilities built and operated solely by Michael L. Hauge.
          It is not offered as a public product or commercial service.
        </p>

        <div className="mt-12 rounded-lg border border-border bg-subtle p-8 sm:p-10">
          <p className="text-sm font-medium uppercase tracking-widest text-muted">
            What It Does
          </p>
          <ul className="mt-4 space-y-3 text-sm text-foreground">
            <li>
              Syncs and archives the owner&rsquo;s personal files and media
              backups with Google Drive via standard desktop tools.
            </li>
            <li>
              Supports personal workflow automation exclusively within the
              owner&rsquo;s own authorized accounts.
            </li>
            <li>
              Zero third-party user onboarding, zero public sign-ups, and zero
              commercial data processing.
            </li>
          </ul>
        </div>

        <div className="mt-12 border-t border-border pt-10 text-sm text-muted">
          <p>
            Read the{" "}
            <Link
              href="/woodcrafter/privacy"
              className="font-medium text-foreground underline underline-offset-4 hover:text-muted"
            >
              Woodcrafter Privacy Policy
            </Link>
            .
          </p>
          <p className="mt-3">
            Support &amp; contact:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-medium text-foreground underline underline-offset-4 hover:text-muted"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
