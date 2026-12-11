import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { obscura, obscuraWinnersBanner } from "@/data/obscura";

export default function ObscuraCard() {
  return (
    <article className="mt-12 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card overflow-hidden">
      <div className="p-7 md:p-12 grid md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] gap-8 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-primary mb-5">
            Completed · Kaggle + Devpost · 2026
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            OBSCURA
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl leading-relaxed">
            {obscura.description}
          </p>
          <Button variant="gradient" asChild className="mt-8">
            <Link to="/competitions/obscura">
              Results & certificates <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <Link to="/competitions/obscura" className="block w-full max-w-[320px] mx-auto overflow-hidden rounded-xl border border-primary/20 shadow-lg transition-transform hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <img
            src={obscuraWinnersBanner.preview}
            width={640}
            height={640}
            loading="lazy"
            decoding="async"
            alt="View OBSCURA winners and their award certificates"
            className="block w-full h-auto"
          />
        </Link>
      </div>
      <p className="border-t border-border px-7 md:px-12 py-4 text-sm text-muted-foreground">
        Hosted by BTAJI Crew · Certificates available
      </p>
    </article>
  );
}
