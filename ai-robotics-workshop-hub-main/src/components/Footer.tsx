import { Bot, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12 md:py-10">
        <div className="grid gap-8 md:grid-cols-3 md:gap-12 items-start">
          {/* Column 1: Logo & Subtitle */}
          <div className="flex flex-col items-start justify-center h-full">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-sm">
                <Bot className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold text-foreground">AI & Robotics Summer Workshop</span>
            </div>
            <p className="mt-3 text-sm font-medium text-muted-foreground ml-[3.25rem]">
              Learn • Build • Innovate
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-start md:items-center justify-center h-full">
            <div className="w-full max-w-[200px]">
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-3 text-sm font-medium text-muted-foreground">
                <li><a href="#details" className="inline-block transition-all hover:text-primary hover:translate-x-1">Workshop</a></li>
                <li><a href="#outcomes" className="inline-block transition-all hover:text-primary hover:translate-x-1">Outcomes</a></li>
                <li><a href="#faq" className="inline-block transition-all hover:text-primary hover:translate-x-1">FAQs</a></li>
                <li><a href="#register" className="inline-block transition-all hover:text-primary hover:translate-x-1">Register</a></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col items-start md:items-end justify-center h-full">
            <div className="w-full max-w-[200px]">
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground mb-4">Contact</h4>
              <ul className="space-y-4 text-sm font-medium text-muted-foreground">
                <li>
                  <a href="mailto:hello@rominds.academy" className="group flex items-center gap-3 transition-colors hover:text-primary">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/30 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Mail className="h-4 w-4" />
                    </div>
                    hello@rominds.academy
                  </a>
                </li>
                <li>
                  <a href="tel:+919876543210" className="group flex items-center gap-3 transition-colors hover:text-primary">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/30 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Phone className="h-4 w-4" />
                    </div>
                    +91 98765 43210
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/30 text-primary">
                    <MapPin className="h-4 w-4" />
                  </div>
                  Bengaluru, India
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center text-sm font-medium text-muted-foreground">
          © 2026 AI & Robotics Summer Workshop. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
