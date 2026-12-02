import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Banknote, Check, HandHeart, Smartphone } from "lucide-react";
import { Card, PageHero, Pill, SectionHeading } from "@/components/site/ui";
import { GIVING_FUNDS } from "@/lib/church-data";
import worshipTeam from "@/assets/worship-team.jpg";

export const Route = createFileRoute("/giving")({
  head: () => ({
    meta: [
      { title: "Giving | Springs of Life Ministries International" },
      {
        name: "description",
        content:
          "Give tithes, offerings and gifts towards the building fund, missions, benevolence and youth ministry at Springs of Life Ministries International.",
      },
      { property: "og:title", content: "Giving | Springs of Life Ministries" },
      { property: "og:description", content: "Support the work of the end time harvest." },
    ],
  }),
  component: Giving,
});

const AMOUNTS = ["E50", "E100", "E250", "E500", "E1000"];

function Giving() {
  const [fund, setFund] = useState(GIVING_FUNDS[0]!.id);
  const [amount, setAmount] = useState(AMOUNTS[1]!);

  const selected = GIVING_FUNDS.find((f) => f.id === fund)!;

  return (
    <>
      <PageHero
        eyebrow="Giving"
        title="Give as an act of worship"
        subtitle="Every gift supports the ministry of the word, the care of families and the harvest beyond our walls."
        image={worshipTeam}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading align="left" eyebrow="Choose a fund" title="Where your gift goes" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {GIVING_FUNDS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFund(f.id)}
                  aria-pressed={fund === f.id}
                  className={`rounded-2xl border p-5 text-left transition-colors ${
                    fund === f.id
                      ? "border-gold bg-secondary"
                      : "border-border bg-card hover:border-gold"
                  }`}
                >
                  <span className="flex items-center justify-between font-semibold">
                    {f.name}
                    {fund === f.id && <Check className="h-4 w-4 text-gold" />}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {f.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <Card className="h-fit">
            <h2 className="text-xl font-semibold">Give to {selected.name}</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {AMOUNTS.map((a) => (
                <Pill key={a} active={amount === a} onClick={() => setAmount(a)}>
                  {a}
                </Pill>
              ))}
            </div>

            <div className="mt-8 space-y-4 text-sm">
              <div className="rounded-xl bg-secondary p-4">
                <p className="flex items-center gap-2 font-semibold">
                  <Smartphone className="h-4 w-4 text-gold" /> Mobile money
                </p>
                <p className="mt-2 text-muted-foreground">
                  MoMo: <strong className="text-foreground">7800 0000</strong> — reference{" "}
                  <strong className="text-foreground">{selected.name}</strong>
                </p>
              </div>
              <div className="rounded-xl bg-secondary p-4">
                <p className="flex items-center gap-2 font-semibold">
                  <Banknote className="h-4 w-4 text-gold" /> Bank transfer
                </p>
                <p className="mt-2 text-muted-foreground">
                  Springs of Life Ministries International
                  <br />
                  Account: 0000 0000 0000 • Branch code: 000000
                  <br />
                  Reference: {selected.name} — your name
                </p>
              </div>
              <div className="rounded-xl bg-secondary p-4">
                <p className="font-semibold">In person</p>
                <p className="mt-2 text-muted-foreground">
                  Give during the Sunday offering at any of our six branches.
                </p>
              </div>
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Please confirm the banking and mobile money details with the church office before
              sending a gift — these are placeholders until you supply the real ones.
            </p>

            <Link
              to="/pledge"
              className="mt-6 flex items-center justify-center gap-2 rounded-full border border-gold px-5 py-3 text-sm font-semibold text-royal hover:bg-secondary"
            >
              <HandHeart className="h-4 w-4" /> Prefer to commit ahead of time? Make a pledge
            </Link>
          </Card>
        </div>
      </section>
    </>
  );
}
