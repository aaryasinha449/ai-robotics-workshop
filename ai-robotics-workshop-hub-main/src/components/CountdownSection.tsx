import { useState, useEffect } from "react";
import { Clock, Flame, Rocket, GraduationCap } from "lucide-react";

interface CountdownSectionProps {
  onEnrollClick: () => void;
}

export function CountdownSection({ onEnrollClick }: CountdownSectionProps) {
  const targetDate = new Date("2026-07-15T23:59:59").getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const intervalId = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(intervalId);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [targetDate]);

  return (
    <section className="bg-background py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          
          <div className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-1.5 text-sm font-semibold text-destructive mb-6 animate-fade-in-up">
            <Clock className="h-4 w-4" /> ⏰ Enrollment Closing Soon
          </div>
          
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl mb-4 animate-fade-in-up" style={{ animationDelay: '100ms', animationFillMode: 'both' }}>
            Reserve Your Seat Before Registration Ends
          </h2>
          
          <p className="text-lg text-muted-foreground mb-12 animate-fade-in-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
            Join the AI & Robotics Summer Workshop and secure your spot before admissions close.
          </p>

          <div className="relative mx-auto max-w-3xl rounded-[2rem] bg-gradient-to-br from-primary/20 via-primary/5 to-transparent p-1 animate-fade-in-up" style={{ animationDelay: '300ms', animationFillMode: 'both' }}>
            <div className="rounded-[1.9rem] bg-card/80 backdrop-blur-xl p-8 md:p-12 shadow-glow border border-border/50">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-8 mb-10">
                
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Minutes", value: timeLeft.minutes },
                  { label: "Seconds", value: timeLeft.seconds },
                ].map((item, index) => (
                  <div key={item.label} className="flex flex-col items-center">
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-card shadow-soft sm:h-24 sm:w-24 border border-border/40">
                      <span className="text-4xl font-extrabold text-foreground sm:text-5xl tabular-nums">
                        {item.value.toString().padStart(2, "0")}
                      </span>
                    </div>
                    <span className="mt-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </span>
                  </div>
                ))}
                
              </div>

              <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-foreground mb-10">
                <div className="flex items-center gap-2">
                  <Flame className="h-5 w-5 text-orange-500" /> 🔥 Limited Seats Available
                </div>
                <div className="flex items-center gap-2">
                  <Rocket className="h-5 w-5 text-purple-500" /> 🚀 Live Interactive Learning
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-green-500" /> 🎓 Certificate Included
                </div>
              </div>

              <button
                onClick={onEnrollClick}
                className="w-full sm:w-auto rounded-full bg-gradient-primary px-10 py-5 text-lg font-bold text-primary-foreground shadow-glow transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Reserve My Seat Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
