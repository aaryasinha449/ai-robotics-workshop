import { Brain, Bot, Code2, Wrench, Lightbulb, Trophy, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Outcome {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const outcomes: Outcome[] = [
  { title: "Understand AI Fundamentals", description: "Grasp the core concepts of artificial intelligence and how it shapes our world.", Icon: Brain },
  { title: "Learn Robotics Basics", description: "Discover how robots sense, think, and act using sensors and motors.", Icon: Bot },
  { title: "Beginner-Friendly Programming", description: "Write your first lines of code with simple, visual programming concepts.", Icon: Code2 },
  { title: "Build Real Projects", description: "Create hands-on AI and robotics projects from scratch, step by step.", Icon: Wrench },
  { title: "Sharpen Problem-Solving", description: "Boost logical thinking through engaging puzzles and challenges.", Icon: Lightbulb },
  { title: "Final Mini Project", description: "Showcase everything you've learned with a capstone AI & Robotics build.", Icon: Trophy },
];

export function LearningOutcomes() {
  return (
    <section id="outcomes" className="bg-muted/40 py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary animate-fade-in-up">
            What You'll Learn
          </span>
          <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Skills Built for the Future
          </h2>
          <p className="mt-4 text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            Six powerful outcomes designed to spark curiosity and build real confidence.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map(({ title, description, Icon }, index) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 animate-fade-in-up"
              style={{ animationDelay: `${300 + index * 100}ms`, animationFillMode: "both" }}
            >
              <div className="absolute top-0 left-0 h-1 w-0 bg-gradient-primary transition-all duration-500 group-hover:w-full" />
              <div className="flex items-start justify-between mb-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent/30 text-primary transition-all duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground group-hover:scale-110 shadow-sm">
                  <Icon className="h-7 w-7" />
                </div>
                <CheckCircle2 className="h-6 w-6 text-green-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
