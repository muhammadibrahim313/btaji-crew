import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Award, Download, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  findObscuraParticipant,
  certificateAssets,
  awardLabel,
} from "@/data/obscura";

export default function ObscuraCertificate() {
  const { participantId } = useParams();
  const entry = findObscuraParticipant(participantId);
  const assets = entry ? certificateAssets(entry.member) : null;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container pt-28 md:pt-36 pb-24 min-h-[80vh]">
        <Link
          to="/competitions/obscura#participants"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground mb-8"
        >
          <ArrowLeft size={15} />
          OBSCURA participants
        </Link>
        {entry ? (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <Award className="mx-auto text-primary mb-5" size={28} />
              <p className="text-xs uppercase tracking-[0.18em] text-primary mb-4">
                BTAJI Crew · OBSCURA 2026
              </p>
              <h1 className="text-3xl md:text-5xl font-display font-bold break-words">
                {entry.member.name ?? "Name confirmation pending"}
              </h1>
              <p className="mt-4 text-muted-foreground">
                {awardLabel(entry.team)} certificate
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <dl className="grid sm:grid-cols-3 gap-6 p-6 md:p-8 border-b border-border">
                <div>
                  <dt className="text-xs text-muted-foreground mb-2">Team</dt>
                  <dd className="font-medium break-words">{entry.team.name}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground mb-2">
                    Kaggle private rank
                  </dt>
                  <dd className="font-display text-2xl">
                    #{entry.team.privateRank}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground mb-2">
                    Private score
                  </dt>
                  <dd className="font-display text-2xl tabular-nums">
                    {entry.team.score}
                  </dd>
                </div>
              </dl>
              <div className="p-6 md:p-8 text-center">
                {assets ? (
                  <>
                    <h2 className="font-display text-2xl font-semibold">
                      Your certificate
                    </h2>
                    <div className="flex flex-wrap justify-center gap-3 my-6">
                      <Button asChild variant="gradient">
                        <a
                          href={assets.pdf}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open certificate <ArrowUpRight size={16} />
                        </a>
                      </Button>
                      <Button asChild variant="outline">
                        <a
                          href={assets.pdf}
                          download={`${entry.member.name} - OBSCURA.pdf`}
                        >
                          Download PDF <Download size={16} />
                        </a>
                      </Button>
                    </div>
                    <img
                      src={assets.preview}
                      alt={`OBSCURA ${awardLabel(entry.team)} certificate for ${entry.member.name}`}
                      width={2000}
                      height={1415}
                      className="w-full h-auto rounded-lg"
                    />
                  </>
                ) : (
                  <>
                    <h2 className="font-display text-2xl font-semibold">
                      Certificate coming soon
                    </h2>
                    <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-relaxed">
                      We’re preparing the individual certificates. Once they are
                      released, you’ll be able to view and download yours here.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <h1 className="font-display text-3xl font-bold">
              Participant not found
            </h1>
            <p className="mt-4 text-muted-foreground">
              This link does not match an OBSCURA certificate recipient.
            </p>
            <Button asChild className="mt-6">
              <Link to="/competitions/obscura#participants">
                Find your name
              </Link>
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
