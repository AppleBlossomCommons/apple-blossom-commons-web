import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Privacy. DRAFT: the owner approved the text on Dec 24, 2026; Andy and an attorney still need to
 * (docs/09, "Privacy page"). Every statement describes what the site does today, so update this
 * page and its date when that changes: analytics, a new form field, a newsletter or email service,
 * Partner Access, or anything loaded from another company.
 */
export const metadata: Metadata = {
  title: "Privacy",
  description: "What the Apple Blossom Commons website collects, how Chelan Village, LP uses it, and how to ask about your information.",
};

const inlineLink = "font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth";

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-4">
      <h2 id={id} className="text-[26px] leading-[1.1] sm:text-[30px]">
        {title}
      </h2>
      {children}
    </section>
  );
}

function List({ items }: { items: { key: string; text: ReactNode }[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.key} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rounded-full bg-sage-deep" />
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <div className="px-5 py-14 sm:px-[clamp(16px,4vw,56px)] sm:py-[96px] lg:px-(--frame-gutter)">
      <h1 className="text-[46px] leading-[0.98] sm:text-page sm:leading-[0.96] sm:tracking-[-0.03em]">Privacy</h1>
      <div className="mt-6 flex max-w-[680px] flex-col gap-12 sm:mt-8 sm:gap-14 sm:text-xl sm:leading-lead">
        <div className="flex flex-col gap-4">
          <p>
            This website is run by Chelan Village, LP. We only ask for information when you choose to write to us, and we use it to respond and to
            send updates you asked for. We don&apos;t sell it.
          </p>
          <p className="text-muted">Last updated December 24, 2026</p>
        </div>

        <Part id="collect" title="What you send us">
          <List
            items={[
              {
                key: "contact",
                text: (
                  <>
                    <strong>Contact form:</strong> your message, name and email, and whether you want updates about the plan. You can leave a message
                    without giving your name or email.
                  </>
                ),
              },
              {
                key: "partner",
                text: (
                  <>
                    <strong>Partner inquiry:</strong> your name, email and message, what kind of partner you are and, if you choose, your
                    organization, phone number and details about your project.
                  </>
                ),
              },
            ]}
          />
          <p>Please don&apos;t include health details, financial account numbers or other sensitive information in a message.</p>
        </Part>

        <Part id="use" title="How we use it">
          <p>
            We use what you send to read and answer your message, to follow up on partner inquiries, and to send updates if you asked for them. You
            can ask us to stop sending updates at any time.
          </p>
          <p>We keep messages for as long as we need them for those purposes.</p>
        </Part>

        <Part id="others" title="Companies that help run the site">
          <p>We don&apos;t sell your information or give it to others for their own marketing. A few companies handle information so the site can work:</p>
          <List
            items={[
              { key: "google", text: <><strong>Google</strong> delivers and stores the emails our forms send, through Gmail.</> },
              {
                key: "vercel",
                text: (
                  <>
                    <strong>Vercel</strong> hosts the site. Like any web host, it receives technical information when you visit, such as your IP
                    address, your browser type and the pages you open.
                  </>
                ),
              },
              {
                key: "esri",
                text: (
                  <>
                    <strong>Esri</strong> supplies the map on the Site Tour page. Your browser loads the map from Esri, so it receives your IP
                    address when you open that page.
                  </>
                ),
              },
            ]}
          />
          <p>We may also share information if the law requires it.</p>
        </Part>

        <Part id="cookies" title="Cookies and tracking">
          <p>This site doesn&apos;t set cookies, show ads or use analytics that follow you across websites.</p>
          <p>
            When you send a form, the site briefly uses your IP address to limit repeated messages and prevent spam. It isn&apos;t included with your
            message.
          </p>
        </Part>

        <Part id="choices" title="Your choices">
          <p>
            You can ask to see, correct or delete the information you sent us. Use the{" "}
            <Link href="/contact" className={inlineLink}>
              contact form
            </Link>{" "}
            and include the email address you used before, so we can find it.
          </p>
        </Part>

        <Part id="children" title="Children">
          <p>This site is meant for adults. We don&apos;t knowingly collect information from children under 13.</p>
        </Part>

        <Part id="changes" title="Changes to this page">
          <p>If the way we handle information changes, we&apos;ll update this page and the date at the top.</p>
        </Part>
      </div>
    </div>
  );
}
