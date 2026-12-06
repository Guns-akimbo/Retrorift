"use client";

import { useState } from "react";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, AdminHeader } from "@/components/admin/admin-header";
import { PageTabs } from "@/components/admin/ui";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import { StoreTab } from "@/components/admin/settings/store-tab";
import { DeliveryTab } from "@/components/admin/settings/delivery-tab";
import { TeamTab } from "@/components/admin/settings/team-tab";
import { NotificationsTab } from "@/components/admin/settings/notifications-tab";
import { AccountTab } from "@/components/admin/settings/account-tab";

const TABS = [
  { id: "store", label: "Store" },
  { id: "delivery", label: "Delivery fees" },
  { id: "team", label: "Team" },
  { id: "notifications", label: "Notifications" },
  { id: "account", label: "Account" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export type TabProps = { onDirtyChange: (dirty: boolean) => void };

/** Store settings in tabs; leaving a tab with unsaved edits asks first. */
export function SettingsPage() {
  const hydrated = useHydrated();
  const [tab, setTab] = useState<TabId>("store");
  const [dirty, setDirty] = useState(false);
  const [pending, setPending] = useState<TabId | null>(null);

  const go = (next: TabId) => {
    if (next === tab) return;
    if (dirty) setPending(next);
    else setTab(next);
  };

  const props: TabProps = { onDirtyChange: setDirty };

  return (
    <>
      <AdminHeader
        title="Settings"
        description="Store details, delivery fees, your team and your account."
      />
      <AdminBody>
        <PageTabs value={tab} onChange={go} tabs={[...TABS]} />
        <div className="mt-6 max-w-[880px]">
          {!hydrated ? (
            <div className="min-h-[40vh]" />
          ) : (
            <>
              {tab === "store" && <StoreTab {...props} />}
              {tab === "delivery" && <DeliveryTab {...props} />}
              {tab === "team" && <TeamTab {...props} />}
              {tab === "notifications" && <NotificationsTab {...props} />}
              {tab === "account" && <AccountTab {...props} />}
            </>
          )}
        </div>
      </AdminBody>

      <ConfirmDialog
        open={!!pending}
        tone="danger"
        title="Discard changes?"
        body="You have unsaved changes on this tab. Leaving will throw them away."
        confirmLabel="Discard and leave"
        onConfirm={() => {
          if (pending) {
            setDirty(false);
            setTab(pending);
          }
        }}
        onClose={() => setPending(null)}
      />
    </>
  );
}
