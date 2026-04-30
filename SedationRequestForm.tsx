import { useState } from "react";
import { z } from "zod";
import { MessageCircle } from "lucide-react";
import { CLINIC, waUrl } from "@/data/clinic";

const TREATMENTS = [
  "Not sure — need advice",
  "Cleaning / check-up",
  "Filling(s)",
  "Root canal / pulpectomy",
  "Extraction",
  "Multiple procedures in one visit",
  "Special needs / very anxious child",
] as const;

const today = () => new Date().toISOString().slice(0, 10);
const maxDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 90);
  return d.toISOString().slice(0, 10);
};

const schema = z.object({
  parentName: z.string().trim().min(2, "Please enter your name").max(60, "Name too long"),
  childAge: z.coerce
    .number({ invalid_type_error: "Enter your child's age" })
    .int("Whole number only")
    .min(1, "Must be at least 1")
    .max(17, "This form is for children up to 17"),
  treatment: z.enum(TREATMENTS, { errorMap: () => ({ message: "Choose a treatment" }) }),
  preferredDate: z
    .string()
    .min(1, "Pick a preferred date")
    .refine((v) => v >= today(), "Date can't be in the past")
    .refine((v) => v <= maxDate(), "Pick a date within 3 months"),
  notes: z.string().trim().max(300, "Keep notes under 300 characters").optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;
type Errors = Partial<Record<keyof FormData, string>>;

export function SedationRequestForm() {
  const [values, setValues] = useState({
    parentName: "",
    childAge: "",
    treatment: "" as (typeof TREATMENTS)[number] | "",
    preferredDate: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const update = (k: keyof typeof values, v: string) => {
    setValues((p) => ({ ...p, [k]: v }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(values);
    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof FormData;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    const d = result.data;
    const dateLabel = new Date(d.preferredDate).toLocaleDateString("en-IN", {
      weekday: "short", day: "numeric", month: "short", year: "numeric",
    });
    const message =
      `Hi ${CLINIC.shortName}! I'd like to book a laughing-gas sedation visit.\n\n` +
      `• Parent: ${d.parentName}\n` +
      `• Child's age: ${d.childAge} years\n` +
      `• Treatment: ${d.treatment}\n` +
      `• Preferred date: ${dateLabel}` +
      (d.notes ? `\n• Notes: ${d.notes}` : "") +
      `\n\nPlease confirm an available slot. Thank you!`;
    window.open(waUrl(message), "_blank", "noopener,noreferrer");
  };

  const inputCls =
    "mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-border bg-card p-6 shadow-card md:p-8">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-5 w-5 text-whatsapp" />
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Quick request · via WhatsApp</p>
      </div>
      <h3 className="mt-2 font-display text-2xl font-semibold text-deep md:text-3xl">
        Request a sedation appointment
      </h3>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Fill 4 quick fields. We'll open WhatsApp with your message ready to send.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="parentName" className="text-sm font-medium text-deep">Parent's name</label>
          <input
            id="parentName"
            type="text"
            value={values.parentName}
            onChange={(e) => update("parentName", e.target.value)}
            maxLength={60}
            autoComplete="name"
            className={inputCls}
            aria-invalid={!!errors.parentName}
            placeholder="e.g. Riya Patel"
          />
          {errors.parentName && <p className="mt-1 text-xs text-destructive">{errors.parentName}</p>}
        </div>

        <div>
          <label htmlFor="childAge" className="text-sm font-medium text-deep">Child's age (years)</label>
          <input
            id="childAge"
            type="number"
            inputMode="numeric"
            min={1}
            max={17}
            value={values.childAge}
            onChange={(e) => update("childAge", e.target.value)}
            className={inputCls}
            aria-invalid={!!errors.childAge}
            placeholder="e.g. 6"
          />
          {errors.childAge && <p className="mt-1 text-xs text-destructive">{errors.childAge}</p>}
        </div>

        <div>
          <label htmlFor="preferredDate" className="text-sm font-medium text-deep">Preferred date</label>
          <input
            id="preferredDate"
            type="date"
            min={today()}
            max={maxDate()}
            value={values.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
            className={inputCls}
            aria-invalid={!!errors.preferredDate}
          />
          {errors.preferredDate && <p className="mt-1 text-xs text-destructive">{errors.preferredDate}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="treatment" className="text-sm font-medium text-deep">Treatment needed</label>
          <select
            id="treatment"
            value={values.treatment}
            onChange={(e) => update("treatment", e.target.value)}
            className={inputCls}
            aria-invalid={!!errors.treatment}
          >
            <option value="">Select a treatment…</option>
            {TREATMENTS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.treatment && <p className="mt-1 text-xs text-destructive">{errors.treatment}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="notes" className="text-sm font-medium text-deep">
            Notes <span className="text-muted-foreground">(optional)</span>
          </label>
          <textarea
            id="notes"
            value={values.notes}
            onChange={(e) => update("notes", e.target.value)}
            maxLength={300}
            rows={3}
            className={inputCls + " resize-none"}
            placeholder="Anything we should know — past anxiety, medical conditions…"
          />
          <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
            {errors.notes ? <span className="text-destructive">{errors.notes}</span> : <span>We never share your info.</span>}
            <span>{values.notes.length}/300</span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02]"
      >
        <MessageCircle className="h-4 w-4" /> Send request via WhatsApp
      </button>
      <p className="mt-3 text-center text-[11px] text-muted-foreground">
        This opens WhatsApp with your message — you choose when to send.
      </p>
    </form>
  );
}