import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";

/**
 * Contact (Dec 24, 2026, owner): one short form in place of How Can I Participate? and its two
 * forms. No mention of public hearings or comment periods here (owner, Dec 24, 2026).
 * No entrance effects: the page shows at once. The old page's FAQs are archived in components/contact/Faqs.tsx, not shown.
 */
export const metadata: Metadata = {
  title: "Contact",
  description: "Share your thoughts on the plan for Apple Blossom Commons, or ask to receive updates as it takes shape.",
};

const inlineLink = "font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth";

export default function ContactPage() {
  return (
    <div className="grid items-start gap-x-20 gap-y-10 px-5 py-14 sm:px-[clamp(16px,4vw,56px)] sm:py-[96px] lg:px-(--frame-gutter) min-[1000px]:grid-cols-2">
      <div className="flex flex-col gap-5 sm:gap-6">
        <h1 className="text-[46px] leading-[0.98] sm:text-page sm:leading-[0.96] sm:tracking-[-0.03em]">
          Contact us
        </h1>
        <div className="flex max-w-[560px] flex-col gap-4 sm:text-xl">
          <p>
            Share your thoughts on the plan, or ask for updates as it takes shape. Supportive, critical or undecided, every view helps shape a
            better plan.
          </p>
          <p>
            To build, invest or operate here, go to{" "}
            <Link href="/partners" className={inlineLink}>
              Partner with Us
            </Link>
            .
          </p>
        </div>
      </div>

      <section
        id="update-list"
        aria-label="Contact form"
        className="-mx-2 rounded-[20px] bg-sand px-5 py-6 sm:mx-0 sm:rounded-[24px] sm:p-10"
      >
        <ContactForm />
      </section>
    </div>
  );
}
