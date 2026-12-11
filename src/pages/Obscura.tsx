import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Search,
  Trophy,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  obscura,
  obscuraWinnersBanner,
  obscuraTeams,
  obscuraAwards,
  obscuraParticipantCount,
  obscuraCertificateCount,
  filterObscuraTeams,
  certificatePath,
  awardLabel,
} from "@/data/obscura";

export default function Obscura() {
  const [query, setQuery] = useState("");
  const teams = filterObscuraTeams(query);
  const appreciation = obscuraTeams.find((t) => t.writeupAppreciation);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container pt-28 md:pt-36 pb-24">
        <Link
          to="/competitions"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-8"
        >
          <ArrowLeft size={15} />
          All competitions
        </Link>
        <section className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14 items-center" aria-label="OBSCURA results and winners">
          <div>
        <p className="text-xs uppercase tracking-[0.16em] text-primary mb-5">
          BTAJI Crew · Kaggle + Devpost · Completed
        </p>
        <h1 className="text-5xl md:text-7xl font-bold font-display">OBSCURA</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mt-5">
          {obscura.description}
        </p>
        <div className="flex flex-wrap gap-3 mt-7">
          <Button variant="gradient" asChild>
            <a href="#participants">Find your certificate</a>
          </Button>
          <Button variant="ghost-glow" asChild>
            <a
              href={obscura.kaggleUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Kaggle <ArrowUpRight size={16} />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a
              href={obscura.devpostUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Devpost <ArrowUpRight size={16} />
            </a>
          </Button>
        </div>
          </div>
          <figure className="min-w-0 rounded-2xl border border-primary/20 bg-card/60 p-2 sm:p-3 shadow-xl shadow-black/10">
            <a href={obscuraWinnersBanner.full} target="_blank" rel="noopener noreferrer" className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background">
              <img
                src={obscuraWinnersBanner.image}
                srcSet={`${obscuraWinnersBanner.preview} 640w, ${obscuraWinnersBanner.image} 1800w`}
                sizes="(min-width: 1024px) 55vw, 100vw"
                width={1800}
                height={1800}
                decoding="async"
                alt="OBSCURA winners and research write-up appreciation certificates, including all four third-place team members"
                className="block w-full h-auto rounded-lg"
              />
            </a>
            <figcaption className="flex items-center justify-between gap-3 px-2 pt-4 pb-2 text-sm text-muted-foreground">
              <span>Celebrating our winners</span>
              <a href={obscuraWinnersBanner.full} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 shrink-0 text-primary hover:underline">View full size <ArrowUpRight size={15} /></a>
            </figcaption>
          </figure>
        </section>
        <section className="py-10" aria-labelledby="awards-title">
          <h2
            id="awards-title"
            className="font-display text-3xl font-bold flex items-center gap-3"
          >
            <Trophy className="text-primary" />
            Overall awards
          </h2>
          <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
            Awards considered private leaderboard performance together with
            research quality and reproducibility, documentation, and rules
            compliance. Overall award placement differs from Kaggle private
            rank.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            {obscuraAwards.map((team) => (
              <article
                key={team.id}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <p className="text-primary text-sm font-medium">
                  {awardLabel(team)}
                </p>
                <h3 className="font-display text-xl font-semibold mt-4">
                  {team.name}
                </h3>
                <ul className="space-y-2 mt-4">
                  {team.members.map((m) => (
                    <li key={m.id}>
                      <Link
                        className="text-primary hover:underline"
                        to={certificatePath(m)}
                      >
                        {m.name ?? "Name confirmation pending"}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground mt-5">
                  Kaggle private rank #{team.privateRank} · {team.score}
                </p>
              </article>
            ))}
          </div>
          {appreciation && (
            <article className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-6">
              <h3 className="flex items-center gap-2 font-display text-xl">
                <Award size={20} />
                Research Write-up Appreciation
              </h3>
              <p className="mt-3">
                <Link
                  className="text-primary hover:underline"
                  to={certificatePath(appreciation.members[0])}
                >
                  {appreciation.members[0].name}
                </Link>{" "}
                · Aether: Generalization Beyond Familiar Sites
              </p>
            </article>
          )}
        </section>
        <section
          id="participants"
          aria-labelledby="participants-title"
          className="scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <h2
                id="participants-title"
                className="text-3xl font-display font-bold"
              >
                Participants & teams
              </h2>
              <p className="mt-3 text-muted-foreground">
                {obscuraTeams.length} eligible teams · {obscuraParticipantCount}{" "}
                registered participants
              </p>
            </div>
            <div className="relative w-full md:w-80">
              <label className="sr-only" htmlFor="obscura-search">
                Search teams or participants
              </label>
              <Search
                size={17}
                className="absolute top-3.5 left-3.5 text-muted-foreground"
              />
              <input
                id="obscura-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a team or participant…"
                className="h-11 w-full pl-10 pr-10 rounded-xl border border-border bg-card text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              {query && (
                <button
                  aria-label="Clear search"
                  className="absolute right-2 top-2 p-1.5"
                  onClick={() => setQuery("")}
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
          <p className="my-5 text-sm text-muted-foreground max-w-3xl">
            Participation certificates require both a Kaggle submission and a
            submitted PDF report. {obscuraCertificateCount} individual certificates are
            available. Search for your name, then open your certificate to preview
            or download the PDF.
          </p>
          <a
            href={obscura.leaderboardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline"
          >
            View the full private leaderboard on Kaggle{" "}
            <ArrowUpRight className="inline" size={14} />
          </a>
          <p role="status" className="my-4 text-xs text-muted-foreground">
            Showing {teams.length} of {obscuraTeams.length} eligible teams
          </p>
          <ul className="rounded-2xl border border-border divide-y divide-border overflow-hidden">
            {teams.map((t) => (
              <li
                key={t.id}
                className="grid md:grid-cols-[1fr_170px_1fr] gap-5 p-6 bg-card/40"
              >
                <div>
                  <h3 className="font-semibold break-words">{t.name}</h3>
                  <p className="text-xs text-muted-foreground mt-2">
                    {awardLabel(t)}
                  </p>
                </div>
                <div className="text-sm text-muted-foreground">
                  Private rank #{t.privateRank}
                  <br />
                  <span className="tabular-nums">{t.score}</span>
                </div>
                <ul className="space-y-2">
                  {t.members.map((m) => (
                    <li key={m.id}>
                      {m.name ? (
                        <Link
                          to={certificatePath(m)}
                          className="text-primary hover:underline"
                        >
                          {m.name}
                        </Link>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          Certificate not issued for this release
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          {!teams.length && (
            <p className="py-10 text-center text-muted-foreground">
              No matching teams or participants found.
            </p>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
