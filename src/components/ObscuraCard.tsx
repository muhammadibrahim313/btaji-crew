import { Link } from "react-router-dom";
import { ArrowRight, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";
import { obscura } from "@/data/obscura";

export default function ObscuraCard() {
  return (
    <article className="mt-12 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card overflow-hidden">
      <div className="p-7 md:p-12 grid md:grid-cols-[1fr_auto] gap-8 items-center">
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
              Results & participants <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
        <Satellite
          size={88}
          strokeWidth={1}
          className="hidden md:block text-primary"
        />
      </div>
      <p className="border-t border-border px-7 md:px-12 py-4 text-sm text-muted-foreground">
        Hosted by BTAJI Crew · Certificates are being prepared
      </p>
    </article>
  );
}
