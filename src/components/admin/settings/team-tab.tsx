"use client";

import { useState } from "react";
import { Trash2, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { useCatalog, type TeamMember } from "@/store/admin-catalog";
import { Badge, Button, Field, Select, TextInput } from "@/components/admin/ui";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { FormDialog } from "@/components/admin/settings/form-dialog";
import type { TabProps } from "@/components/admin/settings/settings-page";

const ROLES: TeamMember["role"][] = ["Admin", "Staff"];
const ROLE_NOTE: Record<TeamMember["role"], string> = {
  Owner: "Everything, including billing",
  Admin: "Everything except billing",
  Staff: "Orders and products only",
};

/** Team changes save straight away, so this tab never holds unsaved edits. */
export function TeamTab({ onDirtyChange }: TabProps) {
  void onDirtyChange;
  const team = useCatalog((s) => s.settings.team);
  const saveSettings = useCatalog((s) => s.saveSettings);
  const [inviting, setInviting] = useState(false);
  const [removing, setRemoving] = useState<TeamMember | null>(null);
  const [invite, setInvite] = useState({
    name: "",
    email: "",
    role: "Staff" as TeamMember["role"],
  });
  const [inviteError, setInviteError] = useState("");

  const setTeam = (next: TeamMember[]) => saveSettings({ team: next });
  const initials = (name: string) =>
    name
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  const sendInvite = () => {
    const email = invite.email.trim();
    const error = !invite.name.trim()
      ? "Enter their name"
      : !z.email().safeParse(email).success
        ? "Enter a valid email address"
        : team.some((m) => m.email.toLowerCase() === email.toLowerCase())
          ? "That person is already on the team"
          : "";
    if (error) {
      setInviteError(error);
      return false;
    }
    setTeam([
      ...team,
      {
        id: `t${Date.now()}`,
        name: invite.name.trim(),
        email,
        role: invite.role,
        status: "invited",
      },
    ]);
    toast.success(`Invite sent to ${email}`);
    return true;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-medium">Team members</h2>
          <p className="text-sm text-[#5c5668]">People who can sign in to the back office.</p>
        </div>
        <Button
          type="button"
          onClick={() => {
            setInvite({ name: "", email: "", role: "Staff" });
            setInviteError("");
            setInviting(true);
          }}
        >
          <UserPlus className="size-4" /> Invite member
        </Button>
      </div>

      <ul className="divide-y divide-[#f3f0f7] rounded-2xl border border-[#ede9f3] bg-white">
        {team.map((m) => (
          <li key={m.id} className="flex flex-wrap items-center gap-3 p-4 sm:flex-nowrap">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f1ebff] text-sm font-medium text-[#3f2b85]">
              {initials(m.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 truncate text-sm font-medium">
                {m.name}
                {m.status === "invited" && <Badge tone="warning">Invited</Badge>}
              </p>
              <p className="truncate text-xs text-[#9b95ab]">{m.email}</p>
            </div>
            <div className="flex w-full items-center gap-2 sm:w-auto">
              {m.role === "Owner" ? (
                <span className="flex-1 text-sm text-[#5c5668] sm:w-[150px] sm:flex-none">
                  Owner
                </span>
              ) : (
                <div className="flex-1 sm:w-[150px] sm:flex-none">
                  <Select
                    aria-label={`Role for ${m.name}`}
                    value={m.role}
                    onChange={(e) => {
                      setTeam(
                        team.map((x) =>
                          x.id === m.id ? { ...x, role: e.target.value as TeamMember["role"] } : x,
                        ),
                      );
                      toast.success(`${m.name} is now ${e.target.value}`);
                    }}
                    className="h-9 text-sm"
                  >
                    {ROLES.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </Select>
                </div>
              )}
              <button
                type="button"
                disabled={m.role === "Owner"}
                onClick={() => setRemoving(m)}
                aria-label={`Remove ${m.name}`}
                title={m.role === "Owner" ? "The owner can't be removed" : "Remove"}
                className="grid size-9 shrink-0 place-items-center rounded-lg text-[#9b95ab] hover:bg-[#fdecec] hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
      <dl className="grid gap-2 text-xs text-[#5c5668] sm:grid-cols-3">
        {(Object.keys(ROLE_NOTE) as TeamMember["role"][]).map((r) => (
          <div key={r} className="rounded-xl bg-white p-3 ring-1 ring-[#ede9f3]">
            <dt className="font-medium text-[#16121f]">{r}</dt>
            <dd>{ROLE_NOTE[r]}</dd>
          </div>
        ))}
      </dl>

      <InviteDialog
        open={inviting}
        invite={invite}
        error={inviteError}
        onChange={(patch) => {
          setInvite((v) => ({ ...v, ...patch }));
          setInviteError("");
        }}
        onSend={sendInvite}
        onClose={() => setInviting(false)}
      />
      <ConfirmDialog
        open={!!removing}
        tone="danger"
        title={`Remove ${removing?.name ?? ""}?`}
        body="They lose access to the back office straight away."
        confirmLabel="Remove member"
        onConfirm={() => {
          if (!removing) return;
          setTeam(team.filter((m) => m.id !== removing.id));
          toast.success(`${removing.name} removed`);
        }}
        onClose={() => setRemoving(null)}
      />
    </div>
  );
}

/** Invite form in a dialog; stays open while there's an error. */
function InviteDialog({
  open,
  invite,
  error,
  onChange,
  onSend,
  onClose,
}: {
  open: boolean;
  invite: { name: string; email: string; role: TeamMember["role"] };
  error: string;
  onChange: (patch: Partial<{ name: string; email: string; role: TeamMember["role"] }>) => void;
  onSend: () => boolean;
  onClose: () => void;
}) {
  return (
    <FormDialog
      open={open}
      title="Invite a team member"
      description="They'll get an email to set a password."
      submitLabel="Send invite"
      onSubmit={() => {
        if (onSend()) onClose();
      }}
      onClose={onClose}
    >
      <div className="space-y-3">
        <Field label="Full name" htmlFor="inv-name">
          <TextInput
            id="inv-name"
            value={invite.name}
            onChange={(e) => onChange({ name: e.target.value })}
            autoFocus
          />
        </Field>
        <Field label="Email" htmlFor="inv-email">
          <TextInput
            id="inv-email"
            type="email"
            value={invite.email}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </Field>
        <Field label="Role" htmlFor="inv-role" hint={ROLE_NOTE[invite.role]}>
          <Select
            id="inv-role"
            value={invite.role}
            onChange={(e) => onChange({ role: e.target.value as TeamMember["role"] })}
          >
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </Select>
        </Field>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    </FormDialog>
  );
}
