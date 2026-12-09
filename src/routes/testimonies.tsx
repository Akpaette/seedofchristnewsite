import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import { Display, Label } from "@/components/site/ui";
import { TESTIMONY_EMAIL } from "@/lib/church-data";

const TITLE = "Send a Testimony — Seed of Christ Golden Church Worldwide";
const DESCRIPTION = "Email a testimony to Seed of Christ Golden Church Worldwide. Every emailed testimony is reviewed and is never published automatically.";

export const Route = createFileRoute("/testimonies")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/testimonies" }],
  }),
  component: TestimoniesPage,
});

function TestimoniesPage() {
  return (
    <main className="bg-ink px-5 py-20 text-porcelain md:px-8 md:py-28">
      <section aria-labelledby="testimony-heading" className="mx-auto max-w-4xl">
        <Label dark>God&apos;s faithfulness, shared</Label>
        <Display as="h1" className="max-w-4xl text-4xl sm:text-6xl md:text-8xl" color="var(--color-porcelain)">
          <span id="testimony-heading">SHARE A TESTIMONY</span>
        </Display>
        <p className="mt-6 max-w-2xl text-base leading-8 text-paper/75 md:text-lg">
          Send a written testimony directly to the church by email. A photo is entirely optional; include one only if it is appropriate.
        </p>
        <a
          href={`mailto:${TESTIMONY_EMAIL}`}
          aria-label={`Send your testimony by email to ${TESTIMONY_EMAIL}`}
          className="font-label mt-9 inline-flex min-h-12 items-center gap-3 border-2 border-gold bg-gold px-6 py-3.5 text-xs font-bold uppercase text-ink transition-colors hover:bg-transparent hover:text-gold"
        >
          <Mail size={17} aria-hidden="true" />
          Send Your Testimony by Email
        </a>
        <div className="mt-10 border-t border-porcelain/20 pt-7">
          <p className="font-label text-xs font-semibold uppercase text-paper/60">Email address</p>
          <a href={`mailto:${TESTIMONY_EMAIL}`} className="mt-2 inline-flex min-h-11 items-center break-all text-base font-semibold text-gold underline underline-offset-4">
            {TESTIMONY_EMAIL}
          </a>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-paper/75">
            Emailed testimonies are reviewed by the church and are not published automatically. Sending a testimony does not guarantee publication.
          </p>
        </div>
      </section>
    </main>
  );
}
