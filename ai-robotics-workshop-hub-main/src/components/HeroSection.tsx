import { Bot, Cpu, Sparkles, BookOpen, Video, Award } from "lucide-react";

interface HeroSectionProps {
  onEnrollClick: () => void;
}

export function HeroSection({ onEnrollClick }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-20 pb-24 md:pt-28 md:pb-32">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-pulse" style={{ animationDuration: '5s' }} />
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px] mix-blend-multiply" />

      <div className="container relative mx-auto grid items-center gap-12 px-4 md:grid-cols-2">
        <div className="space-y-6 text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-card/70 px-4 py-1.5 text-sm font-semibold text-primary shadow-soft backdrop-blur">
            <Sparkles className="h-4 w-4" /> Summer 2026 Batch · Limited Seats
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-6xl">
            AI & Robotics{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Summer Workshop
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground md:mx-0">
            Join our 4-week AI &amp; Robotics Summer Workshop and explore the exciting
            world of artificial intelligence, coding, and robotics through fun
            hands-on activities and projects.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <button
              onClick={onEnrollClick}
              className="rounded-full bg-gradient-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 hover:shadow-lg"
            >
              Enroll Now →
            </button>
            <a
              href="#details"
              className="rounded-full border border-border bg-card/60 px-8 py-4 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-card"
            >
              Learn More
            </a>
          </div>

          
          
        </div>

        {/* Illustration */}
        <div className="relative mx-auto w-full max-w-md animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          {/* Floating Badges */}
          <div className="absolute -left-12 top-10 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50">
            <BookOpen className="h-4 w-4 text-blue-500" />
            <span className="text-xs font-bold">AI Learning</span>
          </div>
          <div className="absolute -right-8 top-32 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50" style={{ animationDelay: '1s' }}>
            <Cpu className="h-4 w-4 text-purple-500" />
            <span className="text-xs font-bold">Robotics Projects</span>
          </div>
          <div className="absolute -left-8 bottom-32 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50" style={{ animationDelay: '2s' }}>
            <Video className="h-4 w-4 text-orange-500" />
            <span className="text-xs font-bold">Live Classes</span>
          </div>
          <div className="absolute -right-4 bottom-12 hidden sm:flex items-center gap-2 rounded-xl bg-card/90 px-3 py-2 shadow-lg backdrop-blur-md animate-float border border-border/50" style={{ animationDelay: '1.5s' }}>
            <Award className="h-4 w-4 text-green-500" />
            <span className="text-xs font-bold">Certificate</span>
          </div>

          <div className="relative aspect-square rounded-[2rem] bg-gradient-card p-8 shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-primary opacity-10" />
            <svg viewBox="0 0 200 200" className="relative h-full w-full">
              <defs>
                <linearGradient id="bot" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="oklch(0.68 0.18 250)" />
                  <stop offset="100%" stopColor="oklch(0.72 0.19 320)" />
                </linearGradient>
              </defs>
              {/* Antenna */}
              <line x1="100" y1="30" x2="100" y2="55" stroke="oklch(0.5 0.1 250)" strokeWidth="3" />
              <circle cx="100" cy="28" r="6" fill="oklch(0.78 0.2 60)" />
              {/* Head */}
              <rect x="55" y="55" width="90" height="75" rx="18" fill="url(#bot)" />
              {/* Eyes */}
              <circle cx="80" cy="90" r="10" fill="white" />
              <circle cx="120" cy="90" r="10" fill="white" />
              <circle cx="80" cy="92" r="5" fill="oklch(0.3 0.1 260)" />
              <circle cx="120" cy="92" r="5" fill="oklch(0.3 0.1 260)" />
              {/* Smile */}
              <path d="M 80 112 Q 100 125 120 112" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* Body */}
              <rect x="65" y="135" width="70" height="45" rx="10" fill="oklch(0.78 0.13 220)" />
              <circle cx="85" cy="158" r="4" fill="oklch(0.78 0.2 60)" />
              <circle cx="100" cy="158" r="4" fill="oklch(0.72 0.2 145)" />
              <circle cx="115" cy="158" r="4" fill="oklch(0.7 0.22 25)" />
            </svg>
          </div>
          <div className="absolute -top-4 -right-4 rounded-2xl bg-card px-4 py-3 shadow-lg border border-border/50 animate-float" style={{ animationDelay: '0.5s' }}>
            <p className="text-xs text-muted-foreground">Start Date</p>
            <p className="text-sm font-bold text-foreground">15 July 2026</p>
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl bg-card px-4 py-3 shadow-lg border border-border/50 animate-float" style={{ animationDelay: '2.5s' }}>
            <p className="text-xs text-muted-foreground">Workshop Fee</p>
            <p className="text-sm font-bold text-foreground">₹2,999</p>
          </div>
        </div>
      </div>
    </section>
  );
}
