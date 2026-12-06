"use client";

import { useState } from "react";
import { z } from "zod";
import { useCatalog } from "@/store/admin-catalog";
import { Field, SaveBar, TextArea, TextInput } from "@/components/admin/ui";
import { Section } from "@/components/admin/settings/section";
import { useTabForm } from "@/components/admin/settings/use-tab-form";
import type { TabProps } from "@/components/admin/settings/settings-page";

export function StoreTab({ onDirtyChange }: TabProps) {
  const settings = useCatalog((s) => s.settings);
  const saveSettings = useCatalog((s) => s.saveSettings);
  const form = useTabForm(
    {
      storeName: settings.storeName,
      supportEmail: settings.supportEmail,
      phone: settings.phone,
      address: settings.address,
    },
    onDirtyChange,
    saveSettings,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { draft, set } = form;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!draft.storeName.trim()) next.storeName = "Enter the store name";
    if (!z.email().safeParse(draft.supportEmail.trim()).success)
      next.supportEmail = "Enter a valid email address";
    if (draft.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid phone number";
    setErrors(next);
    if (Object.keys(next).length === 0) form.save("Store details saved");
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Section
        title="Store details"
        description="Shown in the footer, on order emails and on the contact page."
      >
        <Field label="Store name" htmlFor="st-name" error={errors.storeName}>
          <TextInput
            id="st-name"
            value={draft.storeName}
            onChange={(e) => set({ storeName: e.target.value })}
            aria-invalid={!!errors.storeName}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Support email"
            htmlFor="st-email"
            error={errors.supportEmail}
            hint="Customers reply to this address."
          >
            <TextInput
              id="st-email"
              type="email"
              value={draft.supportEmail}
              onChange={(e) => set({ supportEmail: e.target.value })}
              aria-invalid={!!errors.supportEmail}
            />
          </Field>
          <Field label="Phone" htmlFor="st-phone" error={errors.phone}>
            <TextInput
              id="st-phone"
              type="tel"
              value={draft.phone}
              onChange={(e) => set({ phone: e.target.value })}
              aria-invalid={!!errors.phone}
            />
          </Field>
        </div>
        <Field
          label="Store address"
          htmlFor="st-address"
          hint="Used on the Store Locator page and invoices."
        >
          <TextArea
            id="st-address"
            value={draft.address}
            onChange={(e) => set({ address: e.target.value })}
            className="min-h-[80px]"
          />
        </Field>
      </Section>
      {form.dirty && <SaveBar dirty saving={form.saving} onCancel={form.reset} />}
    </form>
  );
}
