"use client";

import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LICENSE } from "@/lib/data";
import { Accent } from "./accent";
import { Shaft } from "./ambient";
import { Particles } from "./particles";

const REQUIRED = ["name", "email", "destination"] as const;
const labelClass = "tag grid gap-2 text-[11px] leading-[1.5] font-normal text-lagoon-100/70";

export function Contact({ t, footer }: { t: Dictionary["contact"]; footer: Dictionary["footer"] }) {
  const [invalid, setInvalid] = useState<Set<string>>(new Set());

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const missing = new Set<string>(REQUIRED.filter((k) => !String(data.get(k) ?? "").trim()));
    const emailField = form.elements.namedItem("email") as HTMLInputElement;
    if (!missing.has("email") && !emailField.validity.valid) missing.add("email");
    setInvalid(missing);
    if (missing.size) {
      toast.error(t.toastInvalid);
      return;
    }
    toast.success(t.toastSuccess);
    form.reset();
  };

  const field = (name: string) => ({ name, id: `q-${name}`, "aria-invalid": invalid.has(name) || undefined });

  return (
    <footer id="contact" className="zone-floor grain relative isolate overflow-hidden pt-[112px] pb-10">
      <Shaft left="62%" rotate={14} opacity={0.6} />
      <Shaft left="78%" rotate={20} delay="-5s" width="9%" opacity={0.5} />
      <Particles sparse />
      <div className="relative z-[1] mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-16 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow mb-4">{t.eyebrow}</p>
            <h2 className="display text-5xl font-black md:text-7xl">
              <Accent parts={t.headline} breakBefore />
            </h2>
            <p className="mt-6 max-w-md text-ivory/80">
              {t.body}
            </p>
          </div>
          <form noValidate onSubmit={onSubmit} className="surface-elev reveal grid gap-5 rounded-[28px] p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Label className={labelClass}>
                {t.name}
                <Input className="field" placeholder={t.namePlaceholder} autoComplete="name" {...field("name")} />
              </Label>
              <Label className={labelClass}>
                {t.company}
                <Input className="field" placeholder={t.companyPlaceholder} autoComplete="organization" {...field("company")} />
              </Label>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Label className={labelClass}>
                {t.email}
                <Input type="email" className="field" placeholder={t.emailPlaceholder} autoComplete="email" {...field("email")} />
              </Label>
              <Label className={labelClass}>
                {t.destination}
                <Input className="field" placeholder={t.destinationPlaceholder} {...field("destination")} />
              </Label>
            </div>
            <Label className={labelClass}>
              {t.requirement}
              <Textarea rows={3} className="field min-h-0 field-sizing-fixed" placeholder={t.requirementPlaceholder} {...field("requirement")} />
            </Label>
            <Button
              type="submit"
              className="btn-gold h-auto justify-self-start rounded-full border-0 px-7 py-3.5 text-[13px] font-bold tracking-wider uppercase"
            >
              {t.submit}
            </Button>
          </form>
        </div>
        <div className="foil-rule mt-24 mb-8 opacity-60" />
        <div className="flex flex-col justify-between gap-3 text-[12px] tracking-wide text-ivory/60 md:flex-row">
          <p>{footer.copyright}</p>
          <p className="font-mono">
            {footer.license} {LICENSE}
          </p>
        </div>
      </div>
    </footer>
  );
}
