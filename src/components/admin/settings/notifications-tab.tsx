"use client";

import { useCatalog } from "@/store/admin-catalog";
import { Field, SaveBar, TextInput, Toggle } from "@/components/admin/ui";
import { Section } from "@/components/admin/settings/section";
import { useTabForm } from "@/components/admin/settings/use-tab-form";
import type { TabProps } from "@/components/admin/settings/settings-page";

export function NotificationsTab({ onDirtyChange }: TabProps) {
  const settings = useCatalog((s) => s.settings);
  const saveSettings = useCatalog((s) => s.saveSettings);
  const form = useTabForm(
    {
      notifyNewOrder: settings.notifyNewOrder,
      notifyLowStock: settings.notifyLowStock,
      lowStockAt: settings.lowStockAt,
    },
    onDirtyChange,
    saveSettings,
  );
  const { draft, set } = form;

  const row = ({
    title,
    body,
    checked,
    onChange,
  }: {
    title: string;
    body: string;
    checked: boolean;
    onChange: (v: boolean) => void;
  }) => (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-0.5 text-xs text-[#5c5668]">{body}</p>
      </div>
      <Toggle label={title} checked={checked} onChange={onChange} />
    </div>
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.save("Notification settings saved");
      }}
      noValidate
      className="space-y-4"
    >
      <Section title="Email alerts" description={`Sent to ${settings.supportEmail}.`}>
        {row({
          title: "New order",
          body: "An email for every paid order, with the items and delivery address.",
          checked: draft.notifyNewOrder,
          onChange: (v) => set({ notifyNewOrder: v }),
        })}
        <div className="border-t border-[#f3f0f7] pt-4">
          {row({
            title: "Low stock",
            body: "A daily email listing products running low.",
            checked: draft.notifyLowStock,
            onChange: (v) => set({ notifyLowStock: v }),
          })}
          {draft.notifyLowStock && (
            <Field
              label="Alert when stock falls to"
              htmlFor="low-at"
              hint="Pieces left, per product"
              className="mt-4 max-w-[200px]"
            >
              <TextInput
                id="low-at"
                inputMode="numeric"
                value={String(draft.lowStockAt)}
                onChange={(e) =>
                  set({ lowStockAt: Number(e.target.value.replace(/\D/g, "")) || 0 })
                }
              />
            </Field>
          )}
        </div>
      </Section>
      {form.dirty && <SaveBar dirty saving={form.saving} onCancel={form.reset} />}
    </form>
  );
}
