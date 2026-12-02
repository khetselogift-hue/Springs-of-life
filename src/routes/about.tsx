import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHeading, Card } from "@/components/site/ui";
import { CHURCH } from "@/lib/church-data";
import founders from "@/assets/founders.jpg";
import congregation from "@/assets/congregation.jpg";
import prayer from "@/assets/prayer.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Leadership | Springs of Life Ministries International" },
      {
        name: "description",
        content:
          "The story, vision and leadership of Springs of Life Ministries International, founded by Dr. B.E.T. Ntuli and Rev. Mrs. Ntuli.",
      },
      { property: "og:title", content: "About Springs of Life Ministries International" },
      {
        property: "og:description",
        content: "Our founders, our vision and what we believe.",
      },
    ],
  }),
  component: About,
});

const VALUES = [
  { title: "Gather", text: "We meet faithfully as one family, never giving up meeting together." },
  { title: "Grow", text: "We root every believer in the word of God through teaching and study." },
  { title: "Give", text: "We give of ourselves, our means and our time as worship." },
  { title: "Go", text: "We carry the gospel into homes, communities and nations." },
];

const BELIEFS = [
  "The Bible is the inspired, infallible word of God.",
  "Salvation is by grace through faith in Jesus Christ alone.",
  "The baptism and gifts of the Holy Spirit are for the church today.",
  "Holiness and sanctification are the daily calling of every believer.",
  "The church is sent to reap the end time harvest before Christ returns.",
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="A ministry of living springs"
        subtitle={`${CHURCH.name} exists so that every person who walks through our doors comes blessed, equipped and empowered.`}
        image={congregation}
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <img
            src={founders}
            alt="Dr. B.E.T. Ntuli seated beside Rev. Mrs. Ntuli in ministerial attire"
            loading="lazy"
            className="w-full rounded-2xl object-cover shadow-xl"
          />
          <div>
            <SectionHeading
              align="left"
              eyebrow="Founder"
              title="Dr. B.E.T. Ntuli"
              subtitle="Founder and presiding overseer of Springs of Life Ministries International."
            />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Dr. Ntuli answered the call to plant a ministry that would be a spring of living water
              in Eswatini. From one small gathering, the work has grown into six branches, an annual
              convention calendar and a family of ministers he continues to father and equip. His
              preaching is marked by clear, unhurried exposition of scripture and an insistence that
              the church live what it hears.
            </p>
            <div className="my-10 h-px w-full bg-border" />
            <SectionHeading
              align="left"
              eyebrow="Co-Founder"
              title="Rev. Mrs. Ntuli"
              subtitle="Co-founder, and leader of the women's and family ministries."
            />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Rev. Mrs. Ntuli labours alongside her husband, carrying the BoMake women's ministry,
              the couples' programme and the care of families across every branch. Her ministry has
              raised up women leaders in each region and shaped the church's culture of hospitality
              and intercession.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Rhythm"
            title="Gather • Grow • Give • Go"
            subtitle="Four commitments that shape every service, ministry and branch."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <Card key={v.title}>
                <h3 className="font-display text-2xl text-royal">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="What We Believe" title="Our statement of faith" />
            <ul className="mt-8 space-y-4">
              {BELIEFS.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-muted-foreground">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={prayer}
            alt="Members standing in prayer during a service"
            loading="lazy"
            className="w-full rounded-2xl object-cover shadow-xl"
          />
        </div>
      </section>
    </>
  );
}
