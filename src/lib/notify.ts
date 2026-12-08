import { toast } from "sonner";
import { useBag } from "@/store/bag";
import { tNow } from "@/i18n/use-t";

/** Confirms an item went into the bag, with a shortcut to open it. */
export function notifyAddedToBag(name: string, detail: string, quantity = 1) {
  toast.success(
    quantity > 1 ? tNow("toast.addedMany", { quantity, name }) : tNow("toast.added", { name }),
    {
      description: detail,
      action: { label: tNow("toast.viewBag"), onClick: () => useBag.getState().open() },
    },
  );
}

/** Copies text and confirms it with a toast. */
export async function copyWithToast(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(tNow("toast.copied", { label }), { description: text });
  } catch {
    toast.error(tNow("toast.copyFailed", { label: label.toLowerCase() }), {
      description: tNow("toast.copyManually"),
    });
  }
}
