import { toast } from "sonner";
import { useBag } from "@/store/bag";

/** Confirms an item went into the bag, with a shortcut to open it. */
export function notifyAddedToBag(name: string, detail: string, quantity = 1) {
  toast.success(`${quantity > 1 ? `${quantity} × ` : ""}${name} added to your bag`, {
    description: detail,
    action: { label: "View bag", onClick: () => useBag.getState().open() },
  });
}

/** Copies text and confirms it with a toast. */
export async function copyWithToast(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copied`, { description: text });
  } catch {
    toast.error(`Couldn't copy the ${label.toLowerCase()}`, {
      description: "Select it and copy it manually.",
    });
  }
}
