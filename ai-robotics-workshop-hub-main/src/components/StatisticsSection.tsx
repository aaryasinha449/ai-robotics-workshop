import { Users, CalendarDays, Rocket, Award } from "lucide-react";

const stats = [
  {
    value: "500+",
    label: "Students Inspired",
    Icon: Users,
    color: "from-blue-500/20 to-blue-500/5",
    textColor: "text-blue-500",
  },
  {
    value: "4",
    label: "Core Learning Areas",
    Icon: CalendarDays,
    color: "from-purple-500/20 to-purple-500/5",
    textColor: "text-purple-500",
  },
  {
    value: "6+",
    label: "Practical Skills",
    Icon: Rocket,
    color: "from-orange-500/20 to-orange-500/5",
    textColor: "text-orange-500",
  },
  {
    value: "100%",
    label: "Interactive Learning",
    Icon: Award,
    color: "from-green-500/20 to-green-500/5",
    textColor: "text-green-500",
  },
];

export function StatisticsSection() {
  return (
    <section className="relative z-10 -mt-12 px-4 pb-12 sm:-mt-16 sm:pb-20">
      <div className="container mx-auto">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-card/80 p-6 backdrop-blur-xl shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-border animate-fade-in-up`}
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: "both" }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
              <div className="relative flex items-center gap-4">
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-background/80 shadow-inner ${stat.textColor}`}>
                  <stat.Icon className="h-7 w-7" />
                </div>
                <div>
                  <div className="text-3xl font-extrabold tracking-tight text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
