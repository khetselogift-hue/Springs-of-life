import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Card, PageHero, SectionHeading } from "@/components/site/ui";
import { MINISTRIES } from "@/lib/church-data";
import sundaySchool from "@/assets/sunday-school.jpg";

export const Route = createFileRoute("/ministries")({
  head: () => ({
    meta: [
      { title: "Ministries Directory | Springs of Life Ministries International" },
      {
        name: "description",
        content:
          "Worship, intercession, youth, Sunday school, BoMake women, BoBabe men, couples and outreach — find where you belong at Springs of Life.",
      },
      { property: "og:title", content: "Ministries at Springs of Life" },
      {
        property: "og:description",
        content: "Eight ministries serving every age and season of life.",
      },
    ],
  }),
  component: Ministries,
});

function Ministries() {
  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Find where you belong"
        subtitle="Every member has a place to serve, grow and be cared for. Here is where our church life happens through the week."
        image={sundaySchool}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Directory"
          title="Our ministries"
          subtitle="Speak to your branch leadership to join any of these teams."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MINISTRIES.map((m) => (
            <Card key={m.name} className="flex flex-col">
              <h3 className="text-xl font-semibold">{m.name}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
              <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-gold uppercase">
                {m.meets}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-royal p-10 text-center text-white">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">Ready to serve?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">
            Tell us a little about yourself and the ministry you are drawn to, and a leader will be
            in touch.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-royal-deep hover:opacity-90"
          >
            Contact us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
