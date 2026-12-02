import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CalendarDays, Check, MapPin, X } from "lucide-react";
import { Card, PageHero, Pill, SectionHeading } from "@/components/site/ui";
import {
  CHURCH,
  EVENTS_2026,
  EVENT_CATEGORIES,
  type ChurchEvent,
} from "@/lib/church-data";
import calendar from "@/assets/calendar-2026.jpg";
import youth from "@/assets/youth.jpg";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "2026 Church Calendar & Events | Springs of Life Ministries" },
      {
        name: "description",
        content:
          "The full 2026 calendar of Springs of Life Ministries International — conventions, seminars, camps, youth programmes and seasons of prayer, with registration.",
      },
      { property: "og:title", content: "2026 Church Calendar & Events" },
      {
        property: "og:description",
        content: "It Is The Time For The End Time Harvest — see every gathering planned for 2026.",
      },
    ],
  }),
  component: Events,
});

function Events() {
  const [category, setCategory] = useState<string>("All");
  const [registerFor, setRegisterFor] = useState<ChurchEvent | null>(null);
  const [registered, setRegistered] = useState<string[]>([]);

  const filtered = useMemo(
    () => EVENTS_2026.filter((e) => category === "All" || e.category === category),
    [category],
  );

  return (
    <>
      <PageHero
        eyebrow="2026 Calendar"
        title={`"${CHURCH.theme2026}"`}
        subtitle="Every convention, seminar, camp and season of prayer planned for the year across all six branches."
        image={youth}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          align="left"
          eyebrow="Filter"
          title="What's on this year"
          subtitle="Choose a category to narrow the calendar, then register for anything you would like to attend."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {EVENT_CATEGORIES.map((c) => (
            <Pill key={c} active={category === c} onClick={() => setCategory(c)}>
              {c}
            </Pill>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <Card key={e.id} className="flex flex-col">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <p className="min-w-0 truncate text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  {e.category}
                </p>
                <span className="shrink-0 text-xs text-muted-foreground">{e.month}</span>
              </div>
              <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                <CalendarDays className="h-4 w-4 shrink-0 text-gold" /> {e.dates}
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-gold" /> {e.location}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{e.detail}</p>
              {registered.includes(e.id) ? (
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal">
                  <Check className="h-4 w-4 text-gold" /> You're registered
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setRegisterFor(e)}
                  className="mt-5 self-start rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                >
                  Register
                </button>
              )}
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Printed Calendar"
            title="The official 2026 church calendar"
            subtitle="The same dates as published on our annual calendar poster."
          />
          <img
            src={calendar}
            alt="Springs of Life Ministries International 2026 church calendar poster listing events, public holidays and school terms"
            loading="lazy"
            className="mt-10 w-full rounded-2xl border border-border shadow-xl"
          />
        </div>
      </section>

      {registerFor && (
        <RegisterDialog
          event={registerFor}
          onClose={() => setRegisterFor(null)}
          onDone={(id) => {
            setRegistered((r) => [...r, id]);
            setRegisterFor(null);
          }}
        />
      )}
    </>
  );
}

function RegisterDialog({
  event,
  onClose,
  onDone,
}: {
  event: ChurchEvent;
  onClose: () => void;
  onDone: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-royal-deep/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Register for ${event.title}`}
    >
      <div className="w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
          <h2 className="min-w-0 text-xl font-semibold">Register — {event.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 rounded-full p-1 hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {event.dates} • {event.location}
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const n = name.trim();
            const c = contact.trim();
            if (n.length < 2 || n.length > 80) return setError("Please enter your full name.");
            if (c.length < 5 || c.length > 120)
              return setError("Please enter a phone number or email we can reach you on.");
            setError("");
            onDone(event.id);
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
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full rounded-full bg-gold px-5 py-3 font-semibold text-royal-deep hover:opacity-90"
          >
            Confirm registration
          </button>
          <p className="text-xs text-muted-foreground">
            Your details stay with the church office and are used only for this event.
          </p>
        </form>
      </div>
    </div>
  );
}
