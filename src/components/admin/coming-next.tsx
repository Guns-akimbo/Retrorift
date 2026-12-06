import { AdminBody, AdminHeader } from "@/components/admin/admin-header";

/** Placeholder for back-office screens scheduled for the next build pass. */
export function ComingNext({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <AdminHeader title={title} />
      <AdminBody>
        <div className="rounded-2xl border border-dashed border-[#d9dae0] bg-white p-8 md:p-10">
          <p className="text-lg font-medium">This screen is in the next build pass.</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-[#56565f]">
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </AdminBody>
    </>
  );
}
