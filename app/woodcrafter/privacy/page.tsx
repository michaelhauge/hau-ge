import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Woodcrafter Privacy Policy",
  description:
    "Privacy policy for Woodcrafter, a private personal utility operated by Michael L. Hauge.",
};

const CONTACT_EMAIL = "michael@pertamapartners.com";

export default function WoodcrafterPrivacyPage() {
  return (
    <section>
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-muted">
          Privacy Policy
        </p>
        <h1 className="text-balance">Woodcrafter Privacy Policy</h1>
        <p className="mt-4 text-sm text-muted">
          Effective date: December 27, 2026
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-foreground">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              1. Scope and Intended Use
            </h2>
            <p className="mt-2 text-muted">
              Woodcrafter is a private, single-user utility operated solely by
              Michael L. Hauge for personal file archival and workflow
              automation. It is not open to public registration or third-party
              users.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              2. Google User Data Accessed
            </h2>
            <p className="mt-2 text-muted">
              When explicitly authorized by the account owner via Google OAuth,
              Woodcrafter accesses Google Drive files and folder metadata solely
              to upload, synchronize, and verify personal backups within the
              owner&rsquo;s own Google Drive account.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              3. Data Storage, Sharing, and Retention
            </h2>
            <p className="mt-2 text-muted">
              Woodcrafter does not operate external user databases, does not
              collect analytics or advertising cookies, and never sells, rents,
              or shares Google user data with any third party. OAuth tokens are
              stored solely on the owner&rsquo;s local hardware and are retained
              only until revoked.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              4. Google API Services User Data Policy
            </h2>
            <p className="mt-2 text-muted">
              Woodcrafter&rsquo;s use and transfer of information received from
              Google APIs adheres to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline underline-offset-4 hover:text-muted"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              5. Revoking Access and Data Deletion
            </h2>
            <p className="mt-2 text-muted">
              Access can be revoked at any time from{" "}
              <a
                href="https://myaccount.google.com/permissions"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground underline underline-offset-4 hover:text-muted"
              >
                Google Account Third-Party Access
              </a>
              . Because no user data is stored on external Woodcrafter servers,
              revoking access and removing local configuration files immediately
              ends all access.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold tracking-tight">6. Contact</h2>
            <p className="mt-2 text-muted">
              Questions about this policy can be sent to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-foreground underline underline-offset-4 hover:text-muted"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-8 text-sm text-muted">
          <Link
            href="/woodcrafter"
            className="font-medium text-foreground underline underline-offset-4 hover:text-muted"
          >
            Back to Woodcrafter
          </Link>
        </div>
      </div>
    </section>
  );
}
