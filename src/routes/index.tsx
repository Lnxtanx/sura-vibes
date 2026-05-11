import { createFileRoute, Link } from "@tanstack/react-router";
import { Music2, Sparkles, Brain, Radio, Building2, Coffee, Hotel, ShoppingBag, Flower2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sura — Ambient Music for Restaurants, Cafés & Hotels" },
      { name: "description", content: "Elevate your space with neuroscience-backed ambient music. Curated soundscapes for restaurants, hotels, cafés, and malls." },
      { property: "og:title", content: "Sura — Ambient Music for Business" },
      { property: "og:description", content: "Curated ambient soundscapes designed to enhance customer experience." },
    ],
  }),
  component: Landing,
});

const businesses = [
  { name: "Restaurant", icon: Building2 },
  { name: "Café", icon: Coffee },
  { name: "Hotel", icon: Hotel },
  { name: "Mall", icon: ShoppingBag },
  { name: "Spa", icon: Flower2 },
];

const features = [
  { icon: Brain, title: "Science-backed moods", desc: "Soundscapes engineered with neuroscience to evoke focus, calm, or energy." },
  { icon: Sparkles, title: "AI-curated for your business", desc: "Tailored playlists matched to your venue type and time of day." },
  { icon: Radio, title: "Seamless streaming", desc: "Reliable, royalty-cleared audio that plays beautifully — anywhere, all day." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Music2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight">Sura</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/login" className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground">Sign In</Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 -z-10 opacity-40">
          <svg viewBox="0 0 1200 400" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,200 Q300,100 600,200 T1200,200" stroke="oklch(0.58 0.18 250 / 0.3)" strokeWidth="2" fill="none" />
            <path d="M0,220 Q300,140 600,220 T1200,220" stroke="oklch(0.58 0.18 250 / 0.2)" strokeWidth="2" fill="none" />
            <path d="M0,180 Q300,260 600,180 T1200,180" stroke="oklch(0.7 0.12 200 / 0.25)" strokeWidth="2" fill="none" />
          </svg>
        </div>
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card/60 border border-border text-xs font-medium text-muted-foreground mb-6">
            <Sparkles className="h-3 w-3 text-primary" /> Neuroscience-backed soundscapes
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.05]">
            Elevate Your Space with{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Neuroscience-Backed
            </span>{" "}
            Music
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Curated ambient soundscapes for restaurants, hotels, cafés, and malls — designed to enhance customer experience.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              to="/signup"
              className="px-7 py-3.5 rounded-full text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-[var(--shadow-soft)] transition-all hover:scale-[1.02]"
            >
              Get Started Free
            </Link>
            <Link to="/login" className="px-7 py-3.5 rounded-full text-base font-medium border border-border bg-card hover:bg-secondary transition-colors">
              Sign In
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Trusted by 200+ venues worldwide</p>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Sound that works as hard as you do</h2>
          <p className="mt-4 text-muted-foreground">Every playlist is engineered to set the right mood, increase dwell time, and lift your brand.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="p-8 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] transition-shadow">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Business Types */}
      <section className="bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Built for every kind of space</h2>
            <p className="mt-4 text-muted-foreground">From cozy cafés to grand hotel lobbies — Sura adapts to your venue.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {businesses.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.name} className="aspect-square rounded-2xl bg-card border border-border flex flex-col items-center justify-center gap-3 hover:border-primary/40 hover:shadow-[var(--shadow-soft)] transition-all">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{b.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Ready to transform your space?</h2>
        <p className="mt-4 text-muted-foreground text-lg">Start streaming Sura today — no contracts, just sound.</p>
        <Link
          to="/signup"
          className="mt-8 inline-flex px-8 py-4 rounded-full text-base font-medium bg-foreground text-background hover:bg-foreground/90 transition-colors"
        >
          Get Started
        </Link>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-md bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
              <Music2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">Sura</span>
            <span className="text-sm text-muted-foreground ml-3">© {new Date().getFullYear()}</span>
          </div>
          <nav className="flex gap-6 text-sm text-muted-foreground">
            <a href="#">About</a>
            <a href="#">Privacy</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
