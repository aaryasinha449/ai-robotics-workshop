import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { submitEnquiry } from "@/services/api";
import type { EnquiryPayload } from "@/types/workshop";

type Errors = Partial<Record<keyof EnquiryPayload, string>>;

const initial: EnquiryPayload = { name: "", email: "", phone: "" };

function validate(data: EnquiryPayload): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Full name is required";
  else if (data.name.trim().length < 2) errors.name = "Name must be at least 2 characters";

  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Enter a valid email address";

  const phoneDigits = data.phone.replace(/\D/g, "");
  if (!data.phone.trim()) errors.phone = "Phone number is required";
  else if (phoneDigits.length < 10 || phoneDigits.length > 15) errors.phone = "Enter a valid phone number";

  return errors;
}

export function RegistrationForm() {
  const [form, setForm] = useState<EnquiryPayload>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field: keyof EnquiryPayload, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) return;

    setLoading(true);
    try {
      await submitEnquiry(form);
      setSuccess(true);
      setForm(initial);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="register" className="bg-gradient-hero py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 shadow-glow md:p-12">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              Reserve Your Seat
            </h2>
            <p className="mt-3 text-muted-foreground">
              Fill in your details and we'll get back to you with enrollment information.
            </p>
          </div>

          {success ? (
            <div className="rounded-2xl bg-accent/30 p-8 text-center">
              <CheckCircle2 className="mx-auto h-14 w-14 text-primary" />
              <h3 className="mt-4 text-xl font-bold text-foreground">
                Registration Submitted Successfully! 🎉
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Thank you for registering for the AI &amp; Robotics Summer Workshop.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Our team will contact you shortly with enrollment details.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-6 rounded-full bg-card px-6 py-2 text-sm font-semibold text-foreground shadow-soft transition-colors hover:bg-muted"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <Field
                label="Full Name"
                id="name"
                placeholder="e.g. Aarav Sharma"
                value={form.name}
                error={errors.name}
                onChange={(v) => handleChange("name", v)}
              />
              <Field
                label="Email Address"
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                error={errors.email}
                onChange={(v) => handleChange("email", v)}
              />
              <Field
                label="Phone Number"
                id="phone"
                type="tel"
                placeholder="+91 9XXXXXXXXX"
                value={form.phone}
                error={errors.phone}
                onChange={(v) => handleChange("phone", v)}
              />

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" /> Submitting...
                  </>
                ) : (
                  "Register Now"
                )}
              </button>

              <p className="text-center text-xs text-muted-foreground">
                By registering, you agree to receive workshop-related communication.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}

function Field({ label, id, value, onChange, error, type = "text", placeholder }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-primary/40 ${
          error ? "border-destructive" : "border-border"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
