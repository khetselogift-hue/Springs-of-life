import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Mail, MapPin, Phone, User } from "lucide-react";
import { Card, SectionHeading } from "@/components/site/ui";
import { BRANCHES } from "@/lib/church-data";
import congregation from "@/assets/congregation.jpg";

export const Route = createFileRoute("/branches/$slug")({
  loader: ({ params }) => {
    const branch = BRANCHES.find((b) => b.slug === params.slug);
    if (!branch) throw notFound();
    return { branch };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Branch not found | Springs of Life Ministries" }, { name: "robots", content: "noindex" }],
      };
    }
    const { branch } = loaderData;
    const title = `${branch.name} Branch | Springs of Life Ministries International`;
    const description = `${branch.name} (${branch.region}) — ${branch.services
      .map((s) => `${s.time} ${s.label}`)
      .join(", ")}. ${branch.address}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-40 text-center">
      <h1 className="text-3xl font-semibold">Branch not found</h1>
      <Link to="/branches" className="mt-6 inline-block font-semibold text-royal hover:text-gold">
        View all branches
      </Link>
    </div>
  ),
  component: BranchPage,
});

function BranchPage() {
  const { branch } = Route.useLoaderData();
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(branch.mapQuery)}&output=embed`;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-royal-deep pt-32 pb-16 sm:pt-40 sm:pb-20">
        <img
          src={congregation}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-royal-deep/50" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/branches"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" /> All branches
          </Link>
          <p className="mt-6 text-xs font-semibold tracking-[0.28em] text-gold uppercase">
            {branch.region}
          </p>
          <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">
            {branch.name} Branch
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{branch.blurb}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <Card>
              <SectionHeading align="left" eyebrow="Sunday Schedule" title="Service times" />
              <ul className="mt-6 space-y-3">
                {branch.services.map((s) => (
                  <li
                    key={s.label}
                    className="flex items-center justify-between rounded-xl bg-secondary px-4 py-3"
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <Clock className="h-4 w-4 text-gold" /> {s.label}
                    </span>
                    <span className="font-display text-xl text-royal">{s.time}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card>
              <h2 className="text-xl font-semibold">Contact this branch</h2>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {branch.pastor}
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {branch.address}
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="hover:text-royal">
                    {branch.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <a href={`mailto:${branch.email}`} className="break-all hover:text-royal">
                    {branch.email}
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:${branch.phone.replace(/\s/g, "")}`}
                  className="rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                >
                  Call branch
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-gold"
                >
                  Get directions
                </a>
                <Link
                  to="/prayer"
                  className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-gold"
                >
                  Request prayer
                </Link>
              </div>
            </Card>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              title={`Map showing ${branch.name}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[420px] w-full lg:h-full"
            />
          </div>
        </div>
      </section>
    </>
  );
}
