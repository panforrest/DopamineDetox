import { Brain } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-card-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Brain className="h-4 w-4 text-dopamine-purple" />
          <span>
            DopamineDetox — Built for Pioneering Minds AI Grayscale Hackathon
            2026
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted">
          <a
            href="https://github.com/panforrest"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            @panforrest
          </a>
          <span className="text-card-border">|</span>
          <span>Attention Track</span>
        </div>
      </div>
    </footer>
  );
}
