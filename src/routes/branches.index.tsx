import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Card, PageHero, SectionHeading } from "@/components/site/ui";
import { BRANCHES } from "@/lib/church-data";
import worshipTeam from "@/assets/worship-team.jpg";

export const Route = createFileRoute("/branches/")({
  head: () => ({
    meta: [
      { title: "Our Branches | Springs of Life Ministries International" },
      {
        name: "description",
        content:
          "Six branches across Eswatini: Makhewu, Lugongolweni, Lukhetseni, Mzilikazi, Lavumisa and New Village. Service times, maps and contacts.",
      },
      { property: "og:title", content: "Our Branches | Springs of Life Ministries" },
      {
        property: "og:description",
        content: "Find service times, directions and contacts for each of our six branches.",
      },
    ],
  }),
  component: BranchesIndex,
});

function BranchesIndex() {
  return (
    <>
      <PageHero
        eyebrow="Plan Your Visit"
        title="Six branches, one family"
        subtitle="Whichever branch you join, you will find prayer at 9:30, the word taught plainly, and people glad to meet you."
        image={worshipTeam}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Locations"
          title="Where we gather"
          subtitle="Tap a branch for full details, directions and contact options."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {BRANCHES.map((b) => (
            <Card key={b.slug} className="flex flex-col">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                    {b.region}
                  </p>
                  <h2 className="mt-1 truncate text-2xl font-semibold">{b.name}</h2>
                </div>
                <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-royal">
                  Sundays
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{b.blurb}</p>

              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {b.address}
                </li>
                <li className="flex gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {b.services.map((s) => `${s.time} ${s.label}`).join(" • ")}
                </li>
                <li className="flex gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={`tel:${b.phone.replace(/\s/g, "")}`} className="hover:text-royal">
                    {b.phone}
                  </a>
                </li>
                <li className="flex gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={`mailto:${b.email}`} className="break-all hover:text-royal">
                    {b.email}
                  </a>
                </li>
              </ul>

              <Link
                to="/branches/$slug"
                params={{ slug: b.slug }}
                className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold text-royal hover:text-gold"
              >
                View branch page <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
