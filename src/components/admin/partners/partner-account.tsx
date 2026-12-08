"use client";

import { useState } from "react";
import { Clock } from "lucide-react";
import { toast } from "sonner";
import { useCatalog, type AdminPartner } from "@/store/admin-catalog";
import { useAdmin } from "@/store/admin";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, AdminHeader, Panel } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { PasswordInput } from "@/components/admin/password-input";
import {
  Button,
  EmptyState,
  Field,
  PageTabs,
  SaveBar,
  TextArea,
  TextInput,
} from "@/components/admin/ui";
import { RateEditor, ratesError, type RatesValue } from "@/components/admin/partners/rate-editor";
import { fmtDate } from "@/components/admin/partners/shared";

type Tab = "company" | "rates" | "security" | "account";
const TABS: { id: Tab; label: string }[] = [
  { id: "company", label: "Company" },
  { id: "rates", label: "Delivery prices" },
  { id: "security", label: "Security" },
  { id: "account", label: "Account" },
];

/** Settings for a signed-in delivery partner: their own company only. */
export function PartnerAccount() {
  const hydrated = useHydrated();
  const partnerId = useAdmin((s) => s.session?.partnerId);
  const partner = useCatalog((s) => s.partners.find((p) => p.id === partnerId));

  if (!hydrated) return <div className="min-h-[60vh]" />;
  if (!partner)
    return (
      <>
        <AdminHeader title="Settings" />
        <AdminBody>
          <EmptyState
            title="We couldn't find your company"
            body="Sign out and back in, or contact the Retrorift team."
          />
        </AdminBody>
      </>
    );
  return <AccountTabs key={partner.id} partner={partner} />;
}

const companyOf = (p: AdminPartner) => ({
  name: p.name,
  contactName: p.contactName,
  phone: p.phone,
  address: p.address,
});
const ratesOf = (p: AdminPartner): RatesValue => ({ rates: p.rates, coverage: p.coverage });
const EMPTY_PW = { current: "", next: "", confirm: "" };

function AccountTabs({ partner }: { partner: AdminPartner }) {
  const savePartner = useCatalog((s) => s.savePartner);
  const [tab, setTab] = useState<Tab>("company");
  const [pendingTab, setPendingTab] = useState<Tab | null>(null);
  const [company, setCompany] = useState(companyOf(partner));
  const [rates, setRates] = useState<RatesValue>(ratesOf(partner));
  const [pw, setPw] = useState(EMPTY_PW);
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [dialog, setDialog] = useState<"close" | "cancel" | null>(null);

  const dirty: Record<Tab, boolean> = {
    company: JSON.stringify(company) !== JSON.stringify(companyOf(partner)),
    rates: JSON.stringify(rates) !== JSON.stringify(ratesOf(partner)),
    security: pw.current !== "" || pw.next !== "" || pw.confirm !== "",
    account: reason.trim() !== "" && !partner.closure,
  };

  const discard = (t: Tab) => {
    if (t === "company") setCompany(companyOf(partner));
    if (t === "rates") setRates(ratesOf(partner));
    if (t === "security") setPw(EMPTY_PW);
    if (t === "account") setReason("");
    setErrors({});
  };
  const switchTo = (t: Tab) => {
    if (t === tab) return;
    if (dirty[tab]) setPendingTab(t);
    else {
      setErrors({});
      setTab(t);
    }
  };

  const fakeSave = async () => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 450));
    setSaving(false);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (tab === "company") {
      if (company.name.trim().length < 2) errs.name = "Enter your company name";
      if (company.contactName.trim().length < 2) errs.contactName = "Enter a contact person";
      if (company.phone.trim().length < 7) errs.phone = "Enter a phone number";
    }
    if (tab === "rates") {
      const problem = ratesError(rates);
      if (problem) errs.rates = problem;
    }
    if (tab === "security") {
      if (!pw.current) errs.current = "Enter your current password";
      if (pw.next.length < 8) errs.next = "Use at least 8 characters";
      else if (pw.next === pw.current) errs.next = "Choose a password you haven't used here";
      else if (pw.confirm !== pw.next) errs.confirm = "The passwords don't match";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;
    await fakeSave();
    if (tab === "company") {
      savePartner({
        ...partner,
        ...Object.fromEntries(Object.entries(company).map(([k, v]) => [k, v.trim()])),
      });
      toast.success("Company details saved");
    }
    if (tab === "rates") {
      savePartner({
        ...partner,
        coverage: rates.coverage,
        rates: {
          local: rates.coverage.includes("Local") ? rates.rates.local : [],
          nationwide: rates.coverage.includes("Nationwide") ? rates.rates.nationwide : null,
          international: rates.coverage.includes("International")
            ? rates.rates.international
            : null,
        },
      });
      toast.success("Delivery prices saved", {
        description: "New orders use these prices from now.",
      });
    }
    if (tab === "security") {
      // CONFIRM: the backend checks the current password and saves the new one
      setPw(EMPTY_PW);
      toast.success("Password updated");
    }
  };

  return (
    <>
      <AdminHeader title="Settings" description={`${partner.name} · ${partner.email}`} />
      <AdminBody>
        <PageTabs value={tab} onChange={switchTo} tabs={TABS} />
        <form onSubmit={submit} noValidate className="mt-6 max-w-[760px]">
          {tab === "company" && (
            <Panel title="Company details">
              <div className="grid gap-4 px-5 pt-4 pb-5 sm:grid-cols-2">
                <Field
                  label="Company name"
                  htmlFor="acc-name"
                  error={errors.name}
                  className="sm:col-span-2"
                >
                  <TextInput
                    id="acc-name"
                    value={company.name}
                    onChange={(e) => setCompany({ ...company, name: e.target.value })}
                    aria-invalid={!!errors.name}
                  />
                </Field>
                <Field label="Contact person" htmlFor="acc-contact" error={errors.contactName}>
                  <TextInput
                    id="acc-contact"
                    value={company.contactName}
                    onChange={(e) => setCompany({ ...company, contactName: e.target.value })}
                    aria-invalid={!!errors.contactName}
                  />
                </Field>
                <Field label="Phone" htmlFor="acc-phone" error={errors.phone}>
                  <TextInput
                    id="acc-phone"
                    type="tel"
                    value={company.phone}
                    onChange={(e) => setCompany({ ...company, phone: e.target.value })}
                    aria-invalid={!!errors.phone}
                  />
                </Field>
                <Field
                  label="Email"
                  htmlFor="acc-email"
                  hint="Ask the Retrorift team to change your sign-in email."
                  className="sm:col-span-2"
                >
                  <TextInput id="acc-email" value={partner.email} readOnly disabled />
                </Field>
                <Field label="Business address" htmlFor="acc-address" className="sm:col-span-2">
                  <TextInput
                    id="acc-address"
                    value={company.address}
                    onChange={(e) => setCompany({ ...company, address: e.target.value })}
                  />
                </Field>
              </div>
            </Panel>
          )}

          {tab === "rates" && (
            <Panel title="Delivery prices">
              <div className="px-5 pt-1 pb-5">
                <p className="mb-4 text-sm text-[#5c5668]">
                  Retrorift adds your price to the customer&apos;s total at checkout. Changes apply
                  to new orders.
                </p>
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
            </Panel>
          )}

          {tab === "security" && (
            <Panel title="Change password">
              <div className="max-w-[420px] space-y-4 px-5 pt-4 pb-5">
                <Field label="Current password" htmlFor="pw-current" error={errors.current}>
                  <PasswordInput
                    id="pw-current"
                    autoComplete="current-password"
                    value={pw.current}
                    onChange={(e) => setPw({ ...pw, current: e.target.value })}
                    aria-invalid={!!errors.current}
                    className="h-11 rounded-xl"
                  />
                </Field>
                <Field label="New password" htmlFor="pw-next" error={errors.next}>
                  <PasswordInput
                    id="pw-next"
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    value={pw.next}
                    onChange={(e) => setPw({ ...pw, next: e.target.value })}
                    aria-invalid={!!errors.next}
                    className="h-11 rounded-xl"
                  />
                </Field>
                <Field label="Confirm new password" htmlFor="pw-confirm" error={errors.confirm}>
                  <PasswordInput
                    id="pw-confirm"
                    autoComplete="new-password"
                    value={pw.confirm}
                    onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
                    aria-invalid={!!errors.confirm}
                    className="h-11 rounded-xl"
                  />
                </Field>
              </div>
            </Panel>
          )}

          {tab === "account" &&
            (partner.closure ? (
              <div className="rounded-2xl border border-[#f5d48a] bg-[#fffaf0] p-5">
                <p className="flex items-center gap-2 font-medium">
                  <Clock className="size-4 text-[#c58a00]" /> Closure request pending
                </p>
                <p className="mt-1 text-sm text-[#5c5668]">
                  Sent {fmtDate(partner.closure.requestedAt)}. The Retrorift team will review it.
                  You can keep delivering until then.
                </p>
                <blockquote className="mt-3 rounded-xl bg-white px-4 py-3 text-sm italic">
                  “{partner.closure.reason}”
                </blockquote>
                <Button
                  type="button"
                  variant="secondary"
                  className="mt-4"
                  onClick={() => setDialog("cancel")}
                >
                  Cancel request
                </Button>
              </div>
            ) : (
              <Panel title="Close your account">
                <div className="px-5 pt-2 pb-5">
                  <p className="text-sm text-[#5c5668]">
                    Ask Retrorift to close your partner account. You&apos;ll keep access until the
                    team approves it, and any deliveries in progress must be completed or
                    reassigned.
                  </p>
                  <Field
                    label="Why are you leaving?"
                    htmlFor="close-reason"
                    error={errors.reason}
                    className="mt-4"
                  >
                    <TextArea
                      id="close-reason"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      placeholder="This helps the team plan handovers."
                      aria-invalid={!!errors.reason}
                    />
                  </Field>
                  <Button
                    type="button"
                    variant="danger"
                    className="mt-4"
                    onClick={() => {
                      if (reason.trim().length < 5)
                        return setErrors({ reason: "Tell us a little about why" });
                      setErrors({});
                      setDialog("close");
                    }}
                  >
                    Request account closure
                  </Button>
                </div>
              </Panel>
            ))}

          {(tab === "company" || tab === "rates" || tab === "security") && dirty[tab] && (
            <SaveBar
              dirty={dirty[tab]}
              saving={saving}
              onCancel={() => discard(tab)}
              saveLabel={tab === "security" ? "Update password" : "Save changes"}
            />
          )}
        </form>
      </AdminBody>

      <ConfirmDialog
        open={!!pendingTab}
        title="Discard your changes?"
        body="You have unsaved changes on this tab. They'll be lost if you leave."
        confirmLabel="Discard changes"
        tone="danger"
        onConfirm={() => {
          discard(tab);
          if (pendingTab) setTab(pendingTab);
        }}
        onClose={() => setPendingTab(null)}
      />
      <ConfirmDialog
        open={dialog === "close"}
        title="Request account closure?"
        body="The Retrorift team will review your request. You can cancel it until they do."
        confirmLabel="Send request"
        tone="danger"
        onConfirm={() => {
          savePartner({
            ...partner,
            closure: { requestedAt: new Date().toISOString(), reason: reason.trim() },
          });
          setReason("");
          toast.success("Closure request sent");
        }}
        onClose={() => setDialog(null)}
      />
      <ConfirmDialog
        open={dialog === "cancel"}
        title="Cancel your closure request?"
        body="Your account stays open as normal."
        confirmLabel="Cancel request"
        onConfirm={() => {
          savePartner({ ...partner, closure: null });
          toast.success("Closure request cancelled");
        }}
        onClose={() => setDialog(null)}
      />
    </>
  );
}
