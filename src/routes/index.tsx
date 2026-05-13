import { createFileRoute, Link } from "@tanstack/react-router";
import { Music2, Sparkles, Brain, Radio, Building2, Coffee, Hotel, ShoppingBag, Flower2, Play, Heart, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePlayer } from "@/stores/player";
import { PlayerBar } from "@/components/PlayerBar";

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

type Track = { id: string; title: string; duration?: number; is_instrumental?: boolean; album?: { id: string; title: string }; album_title?: string; bpm?: number; key?: string };

// Demo tracks for landing page
const DEMO_TRACKS: Track[] = [
  { id: "demo-track-1", title: "Fogged Rearview", album_title: "Morning Drift", duration: 180, is_instrumental: true },
  { id: "demo-track-2", title: "Morning Window Drift", album_title: "Morning Drift", duration: 210, is_instrumental: true },
  { id: "demo-track-3", title: "Gravel Rain", album_title: "Road Trip", duration: 195, is_instrumental: true },
  { id: "demo-track-4", title: "Seoul Spice, Bangalore Heat", album_title: "Urban Vibes", duration: 165, is_instrumental: true },
];


const businesses = [
  { 
    name: "Restaurant", 
    icon: Building2, 
    desc: "Perfect for dining experiences",
    customers: "350+ restaurants",
    moods: ["Intimate", "Vibrant", "Relaxed", "Fine Dining"],
    stats: "Avg 22% longer dwell time"
  },
  { 
    name: "Café", 
    icon: Coffee, 
    desc: "Warm, inviting atmosphere",
    customers: "120+ cafés",
    moods: ["Cozy", "Creative", "Morning Buzz", "Afternoon Chill"],
    stats: "18% higher retention"
  },
  { 
    name: "Hotel", 
    icon: Hotel, 
    desc: "Luxury lobby & guest areas",
    customers: "85+ hotels",
    moods: ["Elegant", "Tranquil", "Upscale", "Sophisticated"],
    stats: "5-star rating in guest feedback"
  },
  { 
    name: "Mall", 
    icon: ShoppingBag, 
    desc: "High-energy retail spaces",
    customers: "45+ shopping centers",
    moods: ["Energetic", "Breezy", "Holiday Magic", "Weekend Vibe"],
    stats: "15% increase in sales"
  },
  { 
    name: "Spa", 
    icon: Flower2, 
    desc: "Deep relaxation & wellness",
    customers: "60+ wellness centers",
    moods: ["Zen", "Meditative", "Soothing", "Pure Calm"],
    stats: "Clients stay 30% longer"
  },
];

const features = [
  { 
    icon: Brain, 
    title: "Science-Backed Sound", 
    desc: "Music engineered with neuroscience research to enhance focus, reduce stress, and create optimal ambiance for each venue type." 
  },
  { 
    icon: Music2, 
    title: "Commercial License Included", 
    desc: "Royalty-cleared music for business use. No copyright strikes, no legal fees — just play and profit." 
  },
  { 
    icon: Sparkles, 
    title: "AI-Powered Curation", 
    desc: "Smart playlists adapt to time of day, weather, and your business type for the perfect atmosphere automatically." 
  },
  { 
    icon: Radio, 
    title: "Crystal Clear 24/7 Streaming", 
    desc: "High-fidelity audio that never buffers. Play beautifully on any speaker system, anywhere in the world." 
  },
  { 
    icon: Check, 
    title: "60-Second Setup", 
    desc: "Choose your business type, pick your mood, and hit play. No technical expertise required." 
  },
  { 
    icon: Heart, 
    title: "Trusted by 660+ Venues", 
    desc: "Restaurants, hotels, cafés, and malls across 30 countries rely on Sura for their sound identity." 
  },
];

function Landing() {
  const playTrack = usePlayer((s) => s.playTrack);

  const handleListenNow = () => {
    playTrack(DEMO_TRACKS[0], DEMO_TRACKS);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border/60">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg">
              <Music2 className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight">Sura</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How it works</a>
            <a href="#business" className="hover:text-foreground transition-colors">For Business</a>
          </nav>
          <nav className="flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Sign In</Link>
            <Link
              to="/signup"
              className="px-5 py-2.5 rounded-full text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-105 transition-all"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 -z-10 opacity-30">
          <svg viewBox="0 0 1200 800" className="w-full h-full animate-pulse-slow" preserveAspectRatio="none">
            <circle cx="200" cy="200" r="150" fill="oklch(0.7 0.15 280 / 0.3)" />
            <circle cx="1000" cy="600" r="200" fill="oklch(0.6 0.18 220 / 0.3)" />
            <circle cx="600" cy="100" r="120" fill="oklch(0.65 0.14 250 / 0.25)" />
          </svg>
        </div>
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-36 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/20 text-sm font-medium text-foreground mb-8 animate-fade-in-up">
            <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
            <span>Neuroscience-Backed Ambient Music</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-5xl mx-auto leading-[1.05] mb-6 animate-fade-in-up delay-100">
            Science-Backed Ambient{" "}
            <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent drop-shadow-xl">
              Music for Your Business
            </span>
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground/90 max-w-3xl mx-auto mb-10 animate-fade-in-up delay-200">
            Elevate customer experience, boost dwell time, and increase sales with neuroscience-designed soundscapes.
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up delay-300">
            <Link
              to="/signup"
              className="px-8 py-4 rounded-full text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/25 hover:shadow-primary/35 hover:scale-105 transition-all flex items-center gap-2"
            >
              <Play className="h-5 w-5 fill-current" />
              Start Free Trial
            </Link>
            <Link to="/login" className="px-8 py-4 rounded-full text-base font-semibold border-2 border-white/20 bg-white/5 backdrop-blur hover:bg-white/10 transition-all">
              View Samples
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted-foreground/70 animate-fade-in-up delay-400">
            No credit card required · 14-day free trial · Cancel anytime
          </p>
        </div>
        
        {/* Visual Audio Visualization */}
        <div className="mx-auto max-w-5xl px-6 mt-12 animate-fade-in-up delay-500">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-purple-600/60 flex items-center justify-center">
                  <Music2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold">Current Session</div>
                  <div className="text-xs text-muted-foreground">Restaurants • Evening • Calm Mood</div>
                </div>
              </div>
              <Button 
                size="sm" 
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                onClick={handleListenNow}
              >
                <Play className="h-4 w-4 mr-2 fill-current" />
                Listen Now
              </Button>
            </div>
            <div className="h-24 md:h-32 flex items-center justify-center gap-1 overflow-hidden">
              {[...Array(40)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-primary to-purple-400 rounded-t-lg animate-music-bar"
                  style={{
                    height: `${30 + Math.sin(i + Date.now() / 200) * 40}%`,
                    animationDelay: `${i * 0.05}s`,
                    animationDuration: `${1 + Math.random()}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Demo Track Samples */}
        <div className="mx-auto max-w-5xl px-6 mt-8 animate-fade-in-up delay-600">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-primary" />
            <h3 className="text-xl font-bold">Try Our Samples</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DEMO_TRACKS.map((track) => (
              <button
                key={track.id}
                onClick={() => playTrack(track, DEMO_TRACKS)}
                className="group flex items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all text-left shadow-lg"
              >
                <div className="h-10 w-10 rounded-xl bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                  <Play className="h-4 w-4 text-primary fill-current" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate text-foreground group-hover:text-primary transition-colors">{track.title}</div>
                  <div className="text-xs text-muted-foreground truncate">{track.album_title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Trusted by business owners</h2>
            <p className="text-lg text-muted-foreground">See what our customers have to say about transforming their spaces with Sura.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {[
              { name: "Sarah Jenkins", role: "Owner, The Vineyard Bistro", text: "Sura increased our dine-in time by 22%. Guests actually linger longer with the perfect atmosphere.", rating: 5 },
              { name: "Marcus Chen", role: "General Manager, Harborview Hotel", text: "The luxury mood playlists are incredible. Guests frequently compliment our ambiance.", rating: 5 },
              { name: "Elena Rodriguez", role: "Founder, Daily Grind Café", text: "We've tried every music service. Sura is the only one with commercial rights built-in.", rating: 5 },
              { name: "David Park", role: "Operations Director, Metro Plaza Mall", text: "Our holiday playlists are a hit. Sales increased 15% during the season.", rating: 5 },
              { name: "Priya Patel", role: "Spa Director, Wellness Center", text: "Deep relaxation mode transforms our customers' experience instantly.", rating: 5 },
              { name: "Robert Kim", role: "Restaurant Group Owner", text: "Easy setup in minutes. Now we use Sura across all 5 of our locations.", rating: 5 },
            ].map((t, i) => (
              <div key={i} className="bg-card border border-border p-6 md:p-8 rounded-2xl">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <div key={j} className="h-4 w-4 text-yellow-400">
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    </div>
                  ))}
                </div>
                <p className="text-muted-foreground mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 md:py-32 relative">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Why businesses choose Sura</h2>
            <p className="text-lg text-muted-foreground">Experience the difference that scientifically-optimized sound can make in your venue.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="group p-8 rounded-3xl bg-card border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1">
                  <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business Types */}
      <section id="business" className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Built for every kind of space</h2>
            <p className="text-lg text-muted-foreground">Select your business type and we'll curate the perfect sound experience for your customers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businesses.map((b, i) => {
              const Icon = b.icon;
              return (
                <div key={b.name} className="group relative overflow-hidden rounded-3xl bg-card border border-border hover:border-primary/50 hover:shadow-[var(--shadow-soft)] transition-all hover:-translate-y-1">
                  <div className={`absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity`} />
                  <div className="p-8 relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-secondary/50 text-xs font-medium text-primary">{b.customers}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{b.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{b.desc}</p>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Perfect for</div>
                        <div className="flex flex-wrap gap-2">
                          {b.moods.map((mood) => (
                            <span key={mood} className="px-3 py-1 rounded-lg bg-secondary text-xs text-foreground">{mood}</span>
                          ))}
                        </div>
                      </div>
                      <div className="h-px bg-border my-3" />
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-primary">{b.stats}</span>
                        <Link 
                          to="/signup" 
                          className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                        >
                          Try for {b.name} <Play className="h-3 w-3 fill-current" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 md:py-32 bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">How it works</h2>
            <p className="text-lg text-muted-foreground">Three simple steps to transform your venue's sound.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />
            {[{ 
              title: "Create Account", 
              desc: "Get started in 60 seconds. No credit card required for your free trial.",
              details: "Sign up with email or phone. Create your business profile in seconds."
            }, { 
              title: "Customize Your Sound", 
              desc: "Select your business type and perfect the mood. We handle the rest.",
              details: "Choose from 5 business types. Select from 50+ curated moods."
            }, { 
              title: "Start Streaming", 
              desc: "Hit play and enjoy beautiful, science-backed music instantly.",
              details: "Works on any speaker system. 99.9% uptime guarantee."
            }].map((step, i) => (
              <div key={i} className="relative">
                <div className="h-16 w-16 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-6 shadow-lg shadow-primary/25">
                  {i + 1}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{step.desc}</p>
                <div className="pl-4 border-l-2 border-border text-xs text-muted-foreground/80">
                  <div className="font-semibold mb-2">What to expect:</div>
                  {step.details.split(". ").map((detail, j) => (
                    <p key={j} className="flex items-center gap-2 mb-1">
                      <Check className="h-3 w-3 text-primary shrink-0" />
                      {detail}.
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-24 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Ready to transform your space?</h2>
          <p className="text-lg md:text-xl text-muted-foreground/90 mb-10 max-w-2xl mx-auto">Join 660+ businesses already using Sura to create the perfect atmosphere and increase sales by up to 22%.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/signup"
              className="px-10 py-5 rounded-full text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all"
            >
              Get Started Free
            </Link>
            <Link to="/login" className="px-10 py-5 rounded-full text-lg font-semibold border-2 border-white/20 bg-white/10 backdrop-blur hover:bg-white/20 transition-all">
              Sign In
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground/70">
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> No credit card required</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> 14-day free trial</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <Music2 className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-xl font-semibold">Sura</span>
              </div>
              <p className="text-muted-foreground max-w-xs mb-6">
                Neuroscience-backed ambient music for businesses. Elevate customer experience with scientifically-optimized soundscapes.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Twitter</a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">For Business</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">_SAMPLES</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Music2 className="h-3 w-3 text-primary-foreground" />
              </div>
              <span className="font-semibold">Sura</span>
              <span className="text-sm text-muted-foreground ml-3">© {new Date().getFullYear()} All rights reserved</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
      <PlayerBar />
    </div>
  );
}
