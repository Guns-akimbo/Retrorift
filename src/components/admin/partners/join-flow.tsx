"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Check, PartyPopper } from "lucide-react";
import { useCatalog, type AdminPartner } from "@/store/admin-catalog";
import { useAdmin } from "@/store/admin";
import { useHydrated } from "@/hooks/use-hydrated";
import { HOME_FOR } from "@/lib/permissions";
import { PasswordInput } from "@/components/admin/password-input";
import { Button, Field, TextInput } from "@/components/admin/ui";
import { RateEditor, ratesError, type RatesValue } from "@/components/admin/partners/rate-editor";
import { cn } from "@/lib/utils";

const STEPS = ["Password", "Company", "Delivery prices", "Done"] as const;
const DEMO_INVITE = "gokada-express";

/** Invite link → create password → company details → delivery prices → into the portal. */
export function JoinFlow() {
  const hydrated = useHydrated();
  const invite = useSearchParams().get("invite");
  const partner = useCatalog((s) => s.partners.find((p) => p.id === invite));
  // Set once this visit activates the account, so the flow can carry on to "Done"
  const [activated, setActivated] = useState(false);

  if (!hydrated) return <div className="min-h-[50vh]" />;

  if (!invite) {
    return (
      <Notice
        title="Set up your partner account"
        body="Open the invite link Retrorift sent to your email to get started."
      >
        <Link
          href={`/admin/join?invite=${DEMO_INVITE}`}
          className="text-brand text-sm font-medium hover:underline"
        >
          Use demo invite (Northline Express)
        </Link>
      </Notice>
    );
  }
  if (!partner)
    return (
      <Notice
        title="This invite link isn't valid"
        body="It may have been mistyped or withdrawn. Ask the Retrorift team for a new one."
      />
    );
  if (partner.status !== "invited" && !activated)
    return (
      <Notice
        title="This invite has already been used"
        body={`${partner.name} is set up. Sign in with ${partner.email}.`}
      />
    );

  return <JoinSteps key={partner.id} partner={partner} onActivate={() => setActivated(true)} />;
}

function Notice({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mt-10">
      <h1 className="font-display text-[20px] font-bold">{title}</h1>
      <p className="mt-2 text-[14px] text-[#5c5668]">{body}</p>
      <div className="mt-6 flex flex-col items-start gap-3">
        {children}
        <Link
          href="/admin/login"
          className="text-sm text-[#5c5668] hover:text-[#16121f] hover:underline"
        >
          Go to sign in
        </Link>
      </div>
    </div>
  );
}

function JoinSteps({ partner, onActivate }: { partner: AdminPartner; onActivate: () => void }) {
  const router = useRouter();
  const savePartner = useCatalog((s) => s.savePartner);
  const signIn = useAdmin((s) => s.signIn);
  const [step, setStep] = useState(0);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [company, setCompany] = useState({
    name: partner.name,
    contactName: partner.contactName,
    phone: partner.phone,
    address: partner.address,
  });
  const [rates, setRates] = useState<RatesValue>({
    rates: partner.rates,
    coverage: partner.coverage,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (step === 0) {
      if (password.length < 8) errs.password = "Use at least 8 characters";
      else if (confirm !== password) errs.confirm = "The passwords don't match";
    }
    if (step === 1) {
      if (company.name.trim().length < 2) errs.name = "Enter your company name";
      if (company.contactName.trim().length < 2) errs.contactName = "Enter a contact person";
      if (company.phone.trim().length < 7) errs.phone = "Enter a phone number";
      if (company.address.trim().length < 5) errs.address = "Enter your business address";
    }
    if (step === 2) {
      const problem = ratesError(rates);
      if (problem) errs.rates = problem;
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    if (step === 2) {
      // CONFIRM: the backend stores the password and activates the account
      onActivate();
      savePartner({
        ...partner,
        name: company.name.trim(),
        contactName: company.contactName.trim(),
        phone: company.phone.trim(),
        address: company.address.trim(),
        coverage: rates.coverage,
        rates: {
          local: rates.coverage.includes("Local") ? rates.rates.local : [],
          nationwide: rates.coverage.includes("Nationwide") ? rates.rates.nationwide : null,
          international: rates.coverage.includes("International")
            ? rates.rates.international
            : null,
        },
        status: "active",
        access: true,
      });
    }
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finish = () => {
    signIn({
      email: partner.email,
      role: "partner",
      name: company.name.trim(),
      partnerId: partner.id,
    });
    router.replace(HOME_FOR.partner);
  };

  return (
    <div className="mt-8">
      <ol aria-label="Set-up steps" className="flex items-center gap-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
            <span
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full text-xs font-medium transition-colors",
                i < step
                  ? "bg-brand text-white"
                  : i === step
                    ? "ring-brand bg-[#f1ebff] text-[#3f2b85] ring-2"
                    : "bg-[#f3f0f7] text-[#9b95ab]",
              )}
            >
              {i < step ? <Check className="size-3.5" /> : i + 1}
              <span className="sr-only">{label}</span>
            </span>
            {i < STEPS.length - 1 && (
              <span
                className={cn("h-0.5 flex-1 rounded-full", i < step ? "bg-brand" : "bg-[#ede9f3]")}
              />
            )}
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-[#9b95ab]">
        Step {Math.min(step + 1, 4)} of 4 · {STEPS[step]}
      </p>

      {step === 3 ? (
        <div className="mt-6" aria-live="polite">
          <span className="text-brand grid size-12 place-items-center rounded-full bg-[#f1ebff]">
            <PartyPopper className="size-6" />
          </span>
          <h1 className="font-display mt-5 text-[20px] font-bold">You&apos;re all set</h1>
          <p className="mt-2 text-[14px] text-[#5c5668]">
            {company.name} is now a Retrorift delivery partner. Orders assigned to you will appear
            in My deliveries.
          </p>
          <Button className="mt-6 w-full" onClick={finish}>
            Go to my deliveries
          </Button>
        </div>
      ) : (
        <form onSubmit={next} noValidate className="mt-5">
          {step === 0 && (
            <>
              <h1 className="font-display text-[20px] font-bold">Welcome, {partner.name}</h1>
              <p className="mt-1 text-[14px] text-[#5c5668]">
                You&apos;ve been invited to deliver orders for Retrorift. Create a password to get
                started.
              </p>
              <div className="mt-6 space-y-4">
                <Field
                  label="Email"
                  htmlFor="join-email"
                  hint="This is the email your invite was sent to."
                >
                  <TextInput id="join-email" value={partner.email} readOnly disabled />
                </Field>
                <Field label="Password" htmlFor="join-password" error={errors.password}>
                  <PasswordInput
                    id="join-password"
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={!!errors.password}
                    className="h-11 rounded-xl"
                  />
                </Field>
                <Field label="Confirm password" htmlFor="join-confirm" error={errors.confirm}>
                  <PasswordInput
                    id="join-confirm"
                    autoComplete="new-password"
                    placeholder="Type it again"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    aria-invalid={!!errors.confirm}
                    className="h-11 rounded-xl"
                  />
                </Field>
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h1 className="font-display text-[20px] font-bold">Your company</h1>
              <p className="mt-1 text-[14px] text-[#5c5668]">
                The Retrorift team uses these to reach you about deliveries.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field
                  label="Company name"
                  htmlFor="join-name"
                  error={errors.name}
                  className="sm:col-span-2"
                >
                  <TextInput
                    id="join-name"
                    value={company.name}
                    onChange={(e) => setCompany({ ...company, name: e.target.value })}
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field label="Contact person" htmlFor="join-contact" error={errors.contactName}>
                  <TextInput
                    id="join-contact"
                    value={company.contactName}
                    onChange={(e) => setCompany({ ...company, contactName: e.target.value })}
                    aria-invalid={!!errors.contactName}
                  />
                </Field>
                <Field label="Phone" htmlFor="join-phone" error={errors.phone}>
                  <TextInput
                    id="join-phone"
                    type="tel"
                    value={company.phone}
                    onChange={(e) => setCompany({ ...company, phone: e.target.value })}
                    aria-invalid={!!errors.phone}
                  />
                </Field>
                <Field
                  label="Business address"
                  htmlFor="join-address"
                  error={errors.address}
                  className="sm:col-span-2"
                >
                  <TextInput
                    id="join-address"
                    value={company.address}
                    onChange={(e) => setCompany({ ...company, address: e.target.value })}
                    aria-invalid={!!errors.address}
                    placeholder="Street, area, state"
                  />
                </Field>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h1 className="font-display text-[20px] font-bold">Set your delivery prices</h1>
              <p className="mt-1 text-[14px] text-[#5c5668]">
                Retrorift adds your price to the customer&apos;s total at checkout, so enter what
                you charge to deliver.
              </p>
              <div className="mt-6">
                <RateEditor
                  value={rates}
                  onChange={(v) => {
                    setRates(v);
                    setErrors({});
                  }}
                />
                {errors.rates && (
                  <p role="alert" className="mt-3 text-sm text-red-600">
                    {errors.rates}
                  </p>
                )}
              </div>
            </>
          )}
          <div className="mt-7 flex gap-2">
            {step > 0 && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setStep((s) => s - 1);
                  setErrors({});
                }}
                aria-label="Back"
              >
                <ArrowLeft className="size-4" />
              </Button>
            )}
            <Button type="submit" className="flex-1">
              {step === 2 ? "Save prices and finish" : "Continue"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
