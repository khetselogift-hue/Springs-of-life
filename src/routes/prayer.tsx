import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { Card, PageHero, SectionHeading } from "@/components/site/ui";
import { BRANCHES } from "@/lib/church-data";
import prayer from "@/assets/prayer.jpg";

export const Route = createFileRoute("/prayer")({
  head: () => ({
    meta: [
      { title: "Confidential Prayer Request | Springs of Life Ministries" },
      {
        name: "description",
        content:
          "Share a private prayer request with the Springs of Life intercession team. Requests are kept confidential and never published.",
      },
      { property: "og:title", content: "Confidential Prayer Request" },
      {
        property: "og:description",
        content: "Our intercessors would count it a privilege to pray with you.",
      },
    ],
  }),
  component: PrayerPage,
});

const CATEGORIES = ["Healing", "Family", "Provision", "Salvation", "Thanksgiving", "Other"];

function PrayerPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    branch: BRANCHES[0]!.slug,
    category: CATEGORIES[0]!,
    request: "",
    anonymous: false,
  });
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const request = form.request.trim();
    if (request.length < 10) return setError("Please share a little more so we can pray specifically.");
    if (request.length > 1500) return setError("Please keep your request under 1500 characters.");
    if (!form.anonymous && form.name.trim().length === 0)
      return setError("Enter your name, or choose to submit anonymously.");
    setError("");
    setSent(true);
  }

  return (
    <>
      <PageHero
        eyebrow="Prayer & Intercession"
        title="Let us carry this with you"
        subtitle="Whatever you are facing, our intercession team would count it a privilege to stand with you in prayer."
        image={prayer}
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-gold/40 bg-secondary p-5">
          <Lock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
          <p className="text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Completely confidential.</strong> Requests go
            straight to the intercession team. Nothing you write here is published on this website
            or shared with the congregation.
          </p>
        </div>

        {sent ? (
          <Card className="text-center">
            <ShieldCheck className="mx-auto h-12 w-12 text-gold" />
            <h2 className="mt-4 text-2xl font-semibold">Your request has been received</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Our intercessors are praying. If you left contact details, a member of the prayer team
              may reach out quietly to encourage you. Your request remains private.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setForm({ ...form, request: "" });
              }}
              className="mt-8 rounded-full bg-royal px-6 py-3 font-semibold text-white hover:opacity-90"
            >
              Send another request
            </button>
          </Card>
        ) : (
          <Card>
            <SectionHeading align="left" eyebrow="Private Submission" title="Share your request" />
            <form className="mt-8 space-y-5" onSubmit={submit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Your name
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    disabled={form.anonymous}
                    maxLength={80}
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal disabled:opacity-50"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Phone or email (optional)
                  <input
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    maxLength={120}
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Branch
                  <select
                    value={form.branch}
                    onChange={(e) => setForm({ ...form, branch: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal"
                  >
                    {BRANCHES.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium">
                  Prayer focus
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block text-sm font-medium">
                Your request
                <textarea
                  value={form.request}
                  onChange={(e) => setForm({ ...form, request: e.target.value })}
                  rows={6}
                  maxLength={1500}
                  required
                  className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-normal"
                />
                <span className="mt-1 block text-xs font-normal text-muted-foreground">
                  {form.request.length}/1500
                </span>
              </label>

              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={form.anonymous}
                  onChange={(e) => setForm({ ...form, anonymous: e.target.checked })}
                  className="h-4 w-4 accent-[oklch(0.72_0.13_82)]"
                />
                Submit anonymously
              </label>

              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-gold px-6 py-3 font-semibold text-royal-deep hover:opacity-90"
              >
                Send privately
              </button>
            </form>
          </Card>
        )}
      </section>
    </>
  );
}
