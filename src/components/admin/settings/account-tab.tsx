"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAdmin } from "@/store/admin";
import { Button, Field, TextInput } from "@/components/admin/ui";
import { PasswordInput } from "@/components/admin/password-input";
import { Section } from "@/components/admin/settings/section";
import type { TabProps } from "@/components/admin/settings/settings-page";

export function AccountTab({ onDirtyChange }: TabProps) {
  const session = useAdmin((s) => s.session);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof pw, string>>>({});
  const [saving, setSaving] = useState(false);
  const dirty = !!(pw.current || pw.next || pw.confirm);

  useEffect(() => {
    onDirtyChange(dirty);
  }, [dirty, onDirtyChange]);
  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!pw.current) next.current = "Enter your current password";
    if (pw.next.length < 8) next.next = "Use at least 8 characters";
    else if (pw.next === pw.current) next.next = "Choose a password you haven't used here";
    if (pw.confirm !== pw.next) next.confirm = "The passwords don't match";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 500)); // CONFIRM: backend checks the current password
    setSaving(false);
    setPw({ current: "", next: "", confirm: "" });
    toast.success("Password updated");
  };

  const field = (key: keyof typeof pw, label: string, auto: string, placeholder?: string) => (
    <Field label={label} htmlFor={`pw-${key}`} error={errors[key]}>
      <PasswordInput
        id={`pw-${key}`}
        autoComplete={auto}
        placeholder={placeholder}
        value={pw[key]}
        onChange={(e) => {
          setPw((v) => ({ ...v, [key]: e.target.value }));
          setErrors((er) => ({ ...er, [key]: undefined }));
        }}
        aria-invalid={!!errors[key]}
        className="h-11 rounded-xl"
      />
    </Field>
  );

  return (
    <div className="space-y-4">
      <Section
        title="Your account"
        description="The email you sign in with. Ask the store owner to change it."
      >
        <Field label="Email" htmlFor="acc-email">
          <TextInput id="acc-email" value={session?.email ?? ""} disabled readOnly />
        </Field>
      </Section>
      <form onSubmit={submit} noValidate>
        <Section
          title="Change password"
          description="Use at least 8 characters. You'll stay signed in on this device."
        >
          {field("current", "Current password", "current-password")}
          {field("next", "New password", "new-password", "At least 8 characters")}
          {field("confirm", "Confirm new password", "new-password", "Type it again")}
          <div className="flex justify-end gap-2">
            {dirty && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => setPw({ current: "", next: "", confirm: "" })}
              >
                Cancel
              </Button>
            )}
            <Button type="submit" loading={saving} disabled={!dirty}>
              Update password
            </Button>
          </div>
        </Section>
      </form>
    </div>
  );
}
