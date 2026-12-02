import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Clock, Pause, Play, Search } from "lucide-react";
import { Card, PageHero, Pill, SectionHeading } from "@/components/site/ui";
import { SERMONS, SERMON_SERIES, type Sermon } from "@/lib/church-data";
import praise from "@/assets/praise.jpg";

export const Route = createFileRoute("/sermons")({
  head: () => ({
    meta: [
      { title: "Sermon Library | Springs of Life Ministries International" },
      {
        name: "description",
        content:
          "Listen to messages from Dr. B.E.T. Ntuli and the Springs of Life ministry team. Filter by series and search the full sermon library.",
      },
      { property: "og:title", content: "Sermon Library | Springs of Life Ministries" },
      {
        property: "og:description",
        content: "Messages on the end time harvest, sanctification, prayer and family life.",
      },
    ],
  }),
  component: Sermons,
});

function Sermons() {
  const [series, setSeries] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [nowPlaying, setNowPlaying] = useState<Sermon>(SERMONS[0]!);
  const [playing, setPlaying] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERMONS.filter(
      (s) =>
        (series === "All" || s.series === series) &&
        (q === "" ||
          [s.title, s.speaker, s.scripture, s.summary].some((f) => f.toLowerCase().includes(q))),
    );
  }, [series, query]);

  return (
    <>
      <PageHero
        eyebrow="Sermon Library"
        title="Messages that build a life"
        subtitle="Teaching from Dr. B.E.T. Ntuli and the ministry team, archived so you never miss a word."
        image={praise}
      />

      {/* Player */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Card className="bg-royal text-white">
          <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">Now playing</p>
          <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
            <div className="min-w-0">
              <h2 className="text-2xl font-semibold text-white">{nowPlaying.title}</h2>
              <p className="mt-2 text-sm text-white/70">
                {nowPlaying.speaker} • {nowPlaying.scripture} • {nowPlaying.date}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause sermon" : "Play sermon"}
              className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold text-royal-deep transition-transform hover:scale-105"
            >
              {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
            </button>
          </div>
          <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full bg-gold transition-[width] duration-1000"
              style={{ width: playing ? "42%" : "0%" }}
            />
          </div>
          <div className="mt-2 flex justify-between text-xs text-white/60">
            <span>{playing ? "Playing" : "Paused"}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" /> {nowPlaying.duration}
            </span>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-white/75">{nowPlaying.summary}</p>
        </Card>
      </section>

      {/* Filters + list */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <SectionHeading align="left" eyebrow="Browse" title="All sermons" />

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex flex-wrap gap-2">
            {SERMON_SERIES.map((s) => (
              <Pill key={s} active={series === s} onClick={() => setSeries(s)}>
                {s}
              </Pill>
            ))}
          </div>
          <label className="relative block lg:w-72">
            <span className="sr-only">Search sermons</span>
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, speaker, scripture"
              maxLength={80}
              className="w-full rounded-full border border-border bg-card py-2.5 pr-4 pl-9 text-sm"
            />
          </label>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {results.map((s) => (
            <Card key={s.id} className="flex flex-col">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                {s.series}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {s.speaker} • {s.date}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.summary}
              </p>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {s.scripture} • {s.duration}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setNowPlaying(s);
                    setPlaying(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
                >
                  <Play className="h-3.5 w-3.5" /> Play
                </button>
              </div>
            </Card>
          ))}
        </div>

        {results.length === 0 && (
          <p className="mt-12 text-center text-muted-foreground">
            No sermons match that search yet.
          </p>
        )}
      </section>
    </>
  );
}
