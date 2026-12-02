import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Mail, MapPin, Phone } from "lucide-react";
import { Card, PageHero, SectionHeading } from "@/components/site/ui";
import { BRANCHES, CHURCH } from "@/lib/church-data";
import congregation from "@/assets/congregation.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Springs of Life Ministries International" },
      {
        name: "description",
        content:
          "Get in touch with Springs of Life Ministries International — head office in Mzilikazi and six branches across Eswatini.",
      },
      { property: "og:title", content: "Contact Springs of Life Ministries" },
      { property: "og:description", content: "Call, email or visit us this Sunday." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", branch: BRANCHES[0]!.slug, message: "" });
  const [error, setError] = useState("");

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We would love to hear from you"
        subtitle="Questions about visiting, joining a ministry or arranging a visit from a pastor — start here."
        image={congregation}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Head Office" title="Mzilikazi" />
            <ul className="mt-8 space-y-4 text-muted-foreground">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                {CHURCH.hq}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={`tel:${CHURCH.phone.replace(/\s/g, "")}`} className="hover:text-royal">
                  {CHURCH.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <a href={`mailto:${CHURCH.email}`} className="break-all hover:text-royal">
                  {CHURCH.email}
                </a>
              </li>
            </ul>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Map showing Mzilikazi head office"
                src="https://www.google.com/maps?q=Mzilikazi%2C%20Eswatini&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full"
              />
            </div>
          </div>

          <Card>
            {sent ? (
              <div className="py-10 text-center">
                <Check className="mx-auto h-12 w-12 text-gold" />
                <h2 className="mt-4 text-2xl font-semibold">Message sent</h2>
                <p className="mt-3 text-muted-foreground">
                  Thank you — the church office will reply as soon as possible.
                </p>
              </div>
            ) : (
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (form.name.trim().length < 2) return setError("Please enter your name.");
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
                    return setError("Please enter a valid email address.");
                  if (form.message.trim().length < 10)
                    return setError("Please write a little more in your message.");
                  setError("");
                  setSent(true);
                }}
              >
                <h2 className="text-xl font-semibold">Send us a message</h2>
                <label className="block text-sm font-medium">
                  Name
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    maxLength={80}
                    required
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-normal"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    maxLength={255}
                    required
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
                  Message
                  <textarea
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    maxLength={1000}
                    required
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-normal"
                  />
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
                  Send message
                </button>
              </form>
            )}
          </Card>
        </div>
      </section>
    </>
  );
}
