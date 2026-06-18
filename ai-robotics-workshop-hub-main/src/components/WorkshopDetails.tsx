import { Users, Clock, Monitor, IndianRupee, CalendarDays } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Detail {
  label: string;
  value: string;
  subtitle: string;
  Icon: LucideIcon;
}

const details: Detail[] = [
  { label: "Age Group", value: "8 – 14 Years", subtitle: "Perfect for young innovators", Icon: Users },
  { label: "Duration", value: "4 Weeks", subtitle: "Structured learning journey", Icon: Clock },
  { label: "Mode", value: "Online", subtitle: "Learn from anywhere", Icon: Monitor },
  { label: "Fee", value: "₹2,999", subtitle: "Affordable education", Icon: IndianRupee },
  { label: "Start Date", value: "15 July 2026", subtitle: "Limited seats available", Icon: CalendarDays },
];

export function WorkshopDetails() {
  return (
    <section id="details" className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl animate-fade-in-up">
            Workshop at a Glance
          </h2>
          <p className="mt-4 text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: '100ms' }}>
            Everything you need to know about the program — packed into one place.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {details.map(({ label, value, subtitle, Icon }, index) => (
            <div
              key={label}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30 animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 100}ms`, animationFillMode: "both" }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative z-10">
                <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-sm font-semibold uppercase tracking-wider text-primary mb-2">{label}</p>
                <p className="mb-2 text-2xl font-bold tracking-tight text-foreground">{value}</p>
                <p className="text-xs font-medium text-muted-foreground">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
