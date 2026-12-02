import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock, HandHeart, MapPin, PlayCircle, Users } from "lucide-react";
import { Card, SectionHeading } from "@/components/site/ui";
import { BRANCHES, CHURCH, EVENTS_2026, SERMONS } from "@/lib/church-data";
import congregation from "@/assets/congregation.jpg";
import praise from "@/assets/praise.jpg";
import prayer from "@/assets/prayer.jpg";
import youth from "@/assets/youth.jpg";
import sundaySchool from "@/assets/sunday-school.jpg";
import worshipTeam from "@/assets/worship-team.jpg";
import founders from "@/assets/founders.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Springs of Life Ministries International | Gather, Grow, Give, Go" },
      {
        name: "description",
        content:
          "A Spirit-filled family of six branches across Eswatini, founded by Dr. B.E.T. Ntuli. Join us Sundays: 9:30 AM prayer, 10:00 AM Bible study, 10:30 AM main service.",
      },
      { property: "og:title", content: "Springs of Life Ministries International" },
      {
        property: "og:description",
        content: "Gather • Grow • Give • Go — six branches, one family in Christ.",
      },
    ],
  }),
  component: Home,
});

const SCHEDULE = [
  { time: "9:30 AM", label: "Prayer", icon: HandHeart },
  { time: "10:00 AM", label: "Bible Study", icon: BookOpen },
  { time: "10:30 AM", label: "Main Service", icon: Users },
];

function Home() {
  const latest = SERMONS[0]!;
  const upcoming = EVENTS_2026.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[92vh] items-center overflow-hidden bg-royal-deep">
        <img
          src={congregation}
          alt="Congregation gathered in worship at Springs of Life Ministries"
          className="absolute inset-0 h-full w-full object-cover opacity-65"
          width={1440}
          height={1920}
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent,oklch(0.19_0.08_265/0.72))]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-royal-deep/90 via-transparent to-royal-deep/30"
          aria-hidden="true"
        />
        <div
          className="animate-drift orb-3d absolute -top-32 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.72_0.13_82/0.35),transparent)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="animate-drift orb-3d absolute right-0 bottom-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,oklch(0.42_0.16_305/0.35),transparent)] blur-2xl"
          aria-hidden="true"
        />
        <div
          className="animate-float-3d orb-3d absolute top-1/3 right-16 hidden h-24 w-24 rounded-full bg-[radial-gradient(closest-side,oklch(0.87_0.07_88/0.5),transparent)] blur-md lg:block"
          aria-hidden="true"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6">
          <div className="animate-rise max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.32em] text-gold uppercase">
              {CHURCH.tagline}
            </p>
            <h1 className="mt-6 text-5xl leading-[1.05] font-semibold text-white sm:text-6xl lg:text-7xl">
              Springs of Life <span className="text-gradient-gold block">Ministries Int.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              A Spirit-filled family across six branches in Eswatini, founded by Dr. B.E.T. Ntuli.
              Come as you are — leave blessed, equipped and empowered.
            </p>
            <blockquote className="mt-8 max-w-xl border-l-2 border-gold pl-5 text-white/70 italic">
              "{CHURCH.verse.text}"
              <footer className="mt-2 text-sm tracking-[0.2em] text-gold not-italic uppercase">
                {CHURCH.verse.ref}
              </footer>
            </blockquote>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/branches"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-royal-deep transition-transform hover:scale-[1.03]"
              >
                Plan your visit <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/sermons"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                <PlayCircle className="h-4 w-4" /> Watch a sermon
              </Link>
            </div>
          </div>

          <ul className="perspective-1000 mt-16 grid gap-4 sm:grid-cols-3">
            {SCHEDULE.map(({ time, label, icon: Icon }) => (
              <li
                key={label}
                className="card-3d flex items-center gap-4 rounded-2xl border border-gold/25 bg-white/5 p-5 backdrop-blur-md"
              >
                <Icon className="h-6 w-6 shrink-0 text-gold" />
                <div className="min-w-0">
                  <p className="truncate text-sm text-white/65">{label}</p>
                  <p className="font-display text-2xl text-white">{time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Welcome / founders */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="perspective-1000 grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold/25 via-transparent to-purple/20"
              aria-hidden="true"
            />
            <div
              className="animate-float-3d orb-3d absolute -top-8 -right-6 hidden h-28 w-28 rounded-2xl bg-gradient-to-br from-gold via-gold-soft to-gold/40 sm:block"
              aria-hidden="true"
            />
            <img
              src={founders}
              alt="Dr. B.E.T. Ntuli and Rev. Mrs. Ntuli, founders of Springs of Life Ministries International"
              loading="lazy"
              width={720}
              height={1080}
              className="photo-tilt relative w-full rounded-2xl object-cover shadow-2xl"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our Founders"
              title="Dr. B.E.T. Ntuli & Rev. Mrs. Ntuli"
              subtitle="Together they have shepherded Springs of Life Ministries International from a single gathering into a family of six branches, carrying a message of holiness, healing and the end time harvest."
            />
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Dr. Ntuli's ministry is marked by sound teaching of the word and a father's heart for
              pastors and young believers alike. Alongside him, Rev. Mrs. Ntuli leads the women's
              and family ministries, nurturing homes across every branch.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-royal hover:text-gold"
            >
              Read their story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest sermon */}
      <section className="relative isolate overflow-hidden bg-royal py-20 lg:py-28">
        <img
          src={praise}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-royal/90 via-royal/60 to-royal/40"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            light
            align="left"
            eyebrow="Apostle's Latest Sermon"
            title={latest.title}
            subtitle={latest.summary}
          />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70">
            <span>{latest.speaker}</span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-gold" /> {latest.duration}
            </span>
            <span>{latest.scripture}</span>
            <span>{latest.date}</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/sermons"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-semibold text-royal-deep transition-transform hover:scale-[1.03]"
            >
              <PlayCircle className="h-5 w-5" /> Listen now
            </Link>
            <Link
              to="/sermons"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-semibold text-white hover:border-gold hover:text-gold"
            >
              Browse the library
            </Link>
          </div>
        </div>
      </section>

      {/* Branches */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Six Branches, One Family"
          title="Find a church home near you"
          subtitle="Every branch keeps the same heartbeat: prayer, the word, and a family that welcomes you."
        />
        <div className="perspective-1000 mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((b) => (
            <Card key={b.slug}>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                {b.region}
              </p>
              <h3 className="mt-2 text-2xl font-semibold">{b.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{b.blurb}</p>
              <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {b.address}
              </p>
              <Link
                to="/branches/$slug"
                params={{ slug: b.slug }}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:text-gold"
              >
                Branch details <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Life in the church gallery */}
      <section className="bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Life Together"
            title="Moments from our gatherings"
            subtitle="Praise and worship, intercession, youth, Sunday school and the wider congregation."
          />
          <div className="perspective-1000 mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { src: praise, alt: "Worship leader singing during praise and worship" },
              { src: prayer, alt: "Members in prayer and intercession" },
              { src: youth, alt: "Young people seated during a youth gathering" },
              { src: sundaySchool, alt: "Sunday school children with their teacher" },
              { src: worshipTeam, alt: "Members rejoicing in the sanctuary" },
              { src: congregation, alt: "A full congregation during a convention service" },
            ].map((img) => (
              <figure key={img.src} className="photo-tilt overflow-hidden rounded-2xl shadow-lg">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="2026 Calendar"
          title={`"${CHURCH.theme2026}"`}
          subtitle="Conventions, seminars, camps and seasons of prayer across the year."
        />
        <div className="perspective-1000 mt-12 grid gap-6 md:grid-cols-3">
          {upcoming.map((e) => (
            <Card key={e.id}>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                {e.category}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {e.dates} • {e.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.detail}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-full bg-royal px-6 py-3 font-semibold text-white transition-transform hover:scale-[1.03]"
          >
            See the full 2026 calendar <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Prayer CTA */}
      <section className="relative isolate overflow-hidden bg-royal-deep py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <SectionHeading
            light
            eyebrow="We Would Love To Pray With You"
            title="Send a confidential prayer request"
            subtitle="Your request is received privately by our intercession team. Nothing you share is published."
          />
          <Link
            to="/prayer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 font-semibold text-royal-deep transition-transform hover:scale-[1.03]"
          >
            <HandHeart className="h-5 w-5" /> Request prayer
          </Link>
        </div>
      </section>
    </>
  );
}
