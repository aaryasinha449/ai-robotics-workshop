import { UserCheck, Wrench, Video, GraduationCap } from "lucide-react";

const features = [
  {
    title: "Expert Mentors",
    description: "Learn directly from experienced AI and Robotics educators passionate about teaching.",
    Icon: UserCheck,
    gradient: "from-blue-500/20 via-blue-400/10 to-transparent",
    iconBg: "bg-blue-100 dark:bg-blue-900/40",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    title: "Hands-On Projects",
    description: "Build practical, real-world projects instead of only focusing on theory.",
    Icon: Wrench,
    gradient: "from-purple-500/20 via-purple-400/10 to-transparent",
    iconBg: "bg-purple-100 dark:bg-purple-900/40",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Live Interactive Classes",
    description: "Engaging online sessions with dedicated mentor support to answer all questions.",
    Icon: Video,
    gradient: "from-orange-500/20 via-orange-400/10 to-transparent",
    iconBg: "bg-orange-100 dark:bg-orange-900/40",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
  {
    title: "Completion Certificate",
    description: "Receive a verified certificate to showcase your new skills after successful completion.",
    Icon: GraduationCap,
    gradient: "from-green-500/20 via-green-400/10 to-transparent",
    iconBg: "bg-green-100 dark:bg-green-900/40",
    iconColor: "text-green-600 dark:text-green-400",
  },
];

export function WhyParentsChooseSection() {
  return (
    <section className="bg-background py-20 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[100px]" />
      
      <div className="container relative mx-auto px-4 z-10">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-4 animate-fade-in-up">
            Trusted by Parents
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            Why Parents Choose This Workshop
          </h2>
          <p className="mt-4 text-lg text-muted-foreground animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
            We provide a supportive, interactive, and project-driven environment where young minds can thrive.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30 animate-fade-in-up"
              style={{ animationDelay: `${300 + index * 100}ms`, animationFillMode: "both" }}
            >
              {/* Premium gradient hover background */}
              <div className={`absolute inset-0 bg-gradient-to-b ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              
              <div className="relative z-10">
                <div className={`mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl ${feature.iconBg} ${feature.iconColor} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-inner`}>
                  <feature.Icon className="h-8 w-8" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
