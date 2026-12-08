"use client";

import { useFocusTrap } from "@/hooks/use-focus-trap";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import type { DeliveryType } from "@/data/admin";
import { uniqueSlug, useCatalog } from "@/store/admin-catalog";
import { Button, ChipGroup, Field, TextInput } from "@/components/admin/ui";
import { DELIVERY_TYPES } from "@/components/admin/partners/shared";
import { copyWithToast } from "@/lib/notify";

const schema = z.object({
  name: z.string().trim().min(2, "Enter the company name"),
  contactName: z.string().trim().min(2, "Enter a contact person"),
  email: z.email("Enter a valid email address"),
  phone: z.string().trim().min(7, "Enter a phone number"),
  coverage: z.array(z.string()).min(1, "Pick at least one kind of delivery"),
});
type Values = {
  name: string;
  contactName: string;
  email: string;
  phone: string;
  coverage: DeliveryType[];
};
const EMPTY: Values = { name: "", contactName: "", email: "", phone: "", coverage: ["Local"] };

/** Adds a delivery partner as "invited" and hands back their set-up link. */
export function InvitePartnerDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const partners = useCatalog((s) => s.partners);
  const savePartner = useCatalog((s) => s.savePartner);
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  const dialogRef = useRef<HTMLFormElement>(null);
  useFocusTrap(dialogRef, open);
  // Start empty each time the dialog opens, not on every parent re-render
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setValues(EMPTY);
      setErrors({});
    }
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: typeof errors = {};
      for (const issue of parsed.error.issues)
        next[issue.path[0] as keyof Values] ??= issue.message;
      setErrors(next);
      return;
    }
    if (partners.some((p) => p.email.toLowerCase() === values.email.trim().toLowerCase())) {
      setErrors({ email: "A partner with this email already exists" });
      return;
    }
    const id = uniqueSlug(
      values.name,
      partners.map((p) => p.id),
    );
    savePartner({
      id,
      name: values.name.trim(),
      contactName: values.contactName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      coverage: values.coverage,
      status: "invited",
      joinedAt: new Date().toISOString().slice(0, 10),
      access: true,
      completedOrders: 0,
      address: "",
      rates: { local: [], nationwide: null, international: null },
      closure: null,
    });
    const link = `${window.location.origin}/admin/join?invite=${id}`;
    toast.success(`Invite created for ${values.name.trim()}`, {
      description: "Send them this link to set up their account.",
      duration: 10000,
      action: { label: "Copy link", onClick: () => copyWithToast(link, "Invite link") },
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-[#16121f]/40"
          />
          <motion.form
            ref={dialogRef}
            onSubmit={submit}
            noValidate
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-title"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
            className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 sm:max-w-[520px] sm:rounded-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="invite-title" className="text-lg font-semibold">
                  Invite a delivery partner
                </h2>
                <p className="mt-1 text-sm text-[#5c5668]">
                  They&apos;ll get a link to create a password and set their delivery prices.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid size-9 shrink-0 place-items-center rounded-lg text-[#5c5668] hover:bg-[#f3f0f7]"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field
                label="Company name"
                htmlFor="inv-name"
                error={errors.name}
                className="sm:col-span-2"
              >
                <TextInput
                  id="inv-name"
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  aria-invalid={!!errors.name}
                  placeholder="e.g. Metro Logistics"
                  autoFocus
                />
              </Field>
              <Field label="Contact person" htmlFor="inv-contact" error={errors.contactName}>
                <TextInput
                  id="inv-contact"
                  value={values.contactName}
                  onChange={(e) => set("contactName", e.target.value)}
                  aria-invalid={!!errors.contactName}
                />
              </Field>
              <Field label="Phone" htmlFor="inv-phone" error={errors.phone}>
                <TextInput
                  id="inv-phone"
                  type="tel"
                  value={values.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  aria-invalid={!!errors.phone}
                  placeholder="+234"
                />
              </Field>
              <Field
                label="Work email"
                htmlFor="inv-email"
                error={errors.email}
                className="sm:col-span-2"
                hint="The invite link is tied to this email."
              >
                <TextInput
                  id="inv-email"
                  type="email"
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                  aria-invalid={!!errors.email}
                  placeholder="ops@company.ng"
                />
              </Field>
              <Field label="What they deliver" error={errors.coverage} className="sm:col-span-2">
                <ChipGroup
                  label="Coverage"
                  options={DELIVERY_TYPES.map((t) => ({ id: t.id, label: t.label }))}
                  selected={values.coverage}
                  onToggle={(id) =>
                    set(
                      "coverage",
                      values.coverage.includes(id)
                        ? values.coverage.filter((c) => c !== id)
                        : [...values.coverage, id],
                    )
                  }
                />
              </Field>
            </div>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">Send invite</Button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
