import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, HandHeart } from "lucide-react";
import { Card, PageHero, Pill, SectionHeading } from "@/components/site/ui";
import { GIVING_FUNDS } from "@/lib/church-data";
import founders from "@/assets/founders.jpg";

export const Route = createFileRoute("/pledge")({
  head: () => ({
    meta: [
      { title: "Make a Pledge | Springs of Life Ministries International" },
      {
        name: "description",
        content:
          "Pledge a giving commitment towards tithes, the building fund, missions or another ministry at Springs of Life Ministries International.",
      },
      { property: "og:title", content: "Make a Pledge | Springs of Life Ministries" },
      { property: "og:description", content: "Commit in faith towards the work of the end time harvest." },
    ],
  }),
  component: Pledge,
});

const FREQUENCIES = ["Once-off", "Monthly", "Quarterly", "Annually"];

function Pledge() {
  const [fund, setFund] = useState(GIVING_FUNDS[0]!.id);
  const [frequency, setFrequency] = useState<string>(FREQUENCIES[1]!);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selected = GIVING_FUNDS.find((f) => f.id === fund)!;

  if (submitted) {
    return (
      <>
        <PageHero
          eyebrow="Pledge"
          title="Thank you for your pledge"
          subtitle="Your commitment has been received. The church office will follow up with you."
          image={founders}
        />
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
          <Card>
            <p className="flex items-center gap-2 text-lg font-semibold text-royal">
              <Check className="h-5 w-5 text-gold" /> Pledge recorded
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {name}, thank you for pledging {amount ? amount : "your gift"} ({frequency.toLowerCase()})
              towards {selected.name}. May God bless you richly for your faithfulness.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-gold"
            >
              Make another pledge
            </button>
          </Card>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Pledge"
        title="Pledge your giving in faith"
        subtitle="Commit ahead of time towards a fund you feel led to support — the church office will contact you to confirm the details."
        image={founders}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHeading align="left" eyebrow="Choose a fund" title="What your pledge supports" />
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
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <HandHeart className="h-5 w-5 text-gold" /> Pledge to {selected.name}
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">How often will you give this pledge?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {FREQUENCIES.map((f) => (
                <Pill key={f} active={frequency === f} onClick={() => setFrequency(f)}>
                  {f}
                </Pill>
              ))}
            </div>

            <form
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const n = name.trim();
                const c = contact.trim();
                const a = amount.trim();
                if (n.length < 2 || n.length > 80) return setError("Please enter your full name.");
                if (c.length < 5 || c.length > 120)
                  return setError("Please enter a phone number or email we can reach you on.");
                if (a.length < 1 || a.length > 40)
                  return setError("Please enter a pledge amount.");
                setError("");
                setSubmitted(true);
              }}
            >
              <label className="block text-sm font-medium">
                Full name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  required
                  className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal"
                />
              </label>
              <label className="block text-sm font-medium">
                Phone or email
                <input
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  maxLength={120}
                  required
                  className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal"
                />
              </label>
              <label className="block text-sm font-medium">
                Pledge amount
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="e.g. E200"
                  maxLength={40}
                  required
                  className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal"
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-gold px-5 py-3 font-semibold text-royal-deep hover:opacity-90"
              >
                Confirm pledge
              </button>
              <p className="text-xs text-muted-foreground">
                This is a commitment of faith, not a payment. Visit the Giving page for ways to give
                immediately.
              </p>
            </form>
          </Card>
        </div>
      </section>
    </>
  );
}
