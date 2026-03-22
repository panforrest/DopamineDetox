"use client";

import Link from "next/link";
import { Brain, Github } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-card-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Brain className="h-7 w-7 text-dopamine-purple" />
          <span className="text-lg font-bold tracking-tight">
            Dopamine<span className="text-dopamine-purple">Detox</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          <Link
            href="/analyze"
            className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            Feed Analyzer
          </Link>
          <Link
            href="/paste"
            className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            Paste Your Own
          </Link>
          <a
            href="https://github.com/panforrest/DopamineDetox"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-foreground sm:flex"
          >
            <Github className="h-4 w-4" />
          </a>
          <Link
            href="/analyze"
            className="rounded-full bg-dopamine-purple px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-dopamine-purple/80 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            Try It
          </Link>
        </div>
      </div>
    </nav>
  );
}
