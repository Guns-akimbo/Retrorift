"use client";

import { useT } from "@/i18n/use-t";
import { colourName as localColour, productCopy, productName } from "@/i18n/catalog";

import Image from "@/components/ui/img";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, Plus } from "lucide-react";
import { SIZES, isSoldOut, type Product, type Size } from "@/data/catalog";
import { Price } from "@/components/ui/price";
import { POLICY } from "@/data/site";
import { useBag } from "@/store/bag";
import { QuantityStepper } from "@/components/shop/quantity-stepper";
import { RestockForm } from "@/components/shop/restock-form";
import { cn } from "@/lib/utils";
import { notifyAddedToBag } from "@/lib/notify";

// CONFIRM: body measurements are a generic guide until the real size chart arrives.
const SIZE_GUIDE = [
  { size: "S", chest: "86–91", waist: "71–76", hip: "89–94" },
  { size: "M", chest: "96–101", waist: "81–86", hip: "99–104" },
  { size: "L", chest: "106–111", waist: "91–96", hip: "109–114" },
  { size: "XL", chest: "116–121", waist: "101–106", hip: "119–124" },
  { size: "2XL", chest: "126–131", waist: "111–116", hip: "129–134" },
];

const TABS = ["Product Details", "Size Guide", "Shipping & Returns"] as const;
const TAB_KEYS = {
  "Product Details": "product.tabDetails",
  "Size Guide": "product.tabSizeGuide",
  "Shipping & Returns": "product.tabShipping",
} as const;

export function ProductDetail({ product }: { product: Product }) {
  const router = useRouter();
  const { t, locale } = useT();
  const copy = productCopy(locale, product);
  const add = useBag((state) => state.add);
  const [colourName, setColourName] = useState(product.colours[0].name);
  const [size, setSize] = useState<Size | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState<(typeof TABS)[number]>("Product Details");
  const [sizeError, setSizeError] = useState(false);

  const soldOut = isSoldOut(product);
  const colour = product.colours.find((c) => c.name === colourName) ?? product.colours[0];
  const gallery = [
    colour.image,
    ...product.colours.filter((c) => c !== colour).map((c) => c.image),
    ...(product.extraImages ?? []),
  ];
  const [activeImage, setActiveImage] = useState(0);
  const mainImage = gallery[Math.min(activeImage, gallery.length - 1)];
  // Garment cut-outs (no background) sit inside the frame instead of filling it
  const isCutout = (src: string) => product.colours.some((c) => c.cutout === src);

  const requireSize = () => {
    if (!size) {
      setSizeError(true);
      document
        .getElementById("size-picker")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  };

  const addToBag = () => {
    if (!requireSize() || !size) return;
    add({ slug: product.slug, colour: colour.name, size }, quantity);
    notifyAddedToBag(
      productName(locale, product),
      t("product.colourSize", { colour: localColour(locale, colour.name), size }),
      quantity,
    );
  };

  const buyNow = () => {
    if (!requireSize() || !size) return;
    add({ slug: product.slug, colour: colour.name, size }, quantity);
    router.push("/checkout");
  };

  return (
    <div className="mx-auto grid max-w-[2400px] gap-8 px-4 pt-4 md:px-[60px] md:pt-5 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14 xl:grid-cols-[minmax(0,1.25fr)_minmax(480px,1fr)] xl:gap-20">
      {/* Gallery: thumbnails down the side on desktop, under the photo on phones */}
      <div className="flex flex-col gap-3 lg:flex-row-reverse">
        <div className="relative aspect-[4/5] flex-1 overflow-hidden bg-[#f4efe9] lg:max-h-[calc(100vh-140px)] xl:max-h-[min(1100px,calc(100vh+200px))]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mainImage}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Image
                src={mainImage}
                alt={`${product.name} in ${colour.name}`}
                fill
                priority
                sizes="(min-width: 1280px) 55vw, (min-width: 1024px) 760px, 100vw"
                className={isCutout(mainImage) ? "object-contain p-10" : "object-cover object-top"}
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {gallery.length > 1 && (
          <div className="grid grid-cols-5 gap-2 lg:flex lg:w-[72px] lg:shrink-0 lg:flex-col">
            {gallery.slice(0, 5).map((image, i) => (
              <button
                key={image}
                type="button"
                aria-label={`View ${product.colours.find((c) => c.image === image)?.name ?? `image ${i + 1}`}`}
                aria-current={image === mainImage}
                onClick={() => {
                  // Thumbnails of other colourways switch the selected colour too
                  const match = product.colours.find((c) => c.image === image);
                  if (match && match.name !== colour.name) {
                    setColourName(match.name);
                    setActiveImage(0);
                  } else {
                    setActiveImage(i);
                  }
                }}
                className={cn(
                  "relative aspect-[4/5] overflow-hidden bg-[#ececee] ring-offset-2 transition",
                  image === mainImage ? "ring-2 ring-[#16121f]" : "opacity-80 hover:opacity-100",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="80px"
                  className={isCutout(image) ? "object-contain p-1.5" : "object-cover object-top"}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details: stays in view beside the photo */}
      <div className="w-full lg:sticky lg:top-[110px] lg:max-w-[560px] lg:self-start">
        <p className="text-sm text-[#5c5668]">{t(`category.${product.category}`)}</p>
        <h1 className="font-display mt-2 text-[clamp(1.4rem,2vw,1.625rem)] leading-tight font-bold text-[#3b3546] uppercase">
          {productName(locale, product)}
        </h1>
        <p className="mt-1.5 flex items-center gap-3 text-xl text-[#3b3546]">
          <Price ngn={product.price} />
          {soldOut && (
            <span className="rounded-full bg-[#16121f] px-2.5 py-0.5 text-xs font-medium text-white">
              {t("product.soldOut")}
            </span>
          )}
        </p>

        <fieldset className="mt-6">
          <legend className="text-sm text-[#5c5668]">
            {t("product.colour")}{" "}
            <span className="text-[#9b95ab]">— {localColour(locale, colour.name)}</span>
          </legend>
          <div className="mt-2 flex gap-2">
            {product.colours.map((option) => (
              <button
                key={option.name}
                type="button"
                aria-label={localColour(locale, option.name)}
                aria-pressed={option.name === colour.name}
                onClick={() => {
                  setColourName(option.name);
                  setActiveImage(0);
                }}
                className={cn(
                  "grid size-9 place-items-center rounded-full border transition",
                  option.name === colour.name
                    ? "border-[#16121f]"
                    : "border-transparent hover:border-[#cdc7d9]",
                )}
              >
                <span
                  className="size-6 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: option.hex }}
                />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset id="size-picker" className="mt-5">
          <legend className="text-sm text-[#5c5668]">{t("product.size")}</legend>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {SIZES.map((option) => {
              const available = product.inStock.includes(option);
              const selected = size === option;
              return (
                <button
                  key={option}
                  type="button"
                  disabled={!available}
                  aria-pressed={selected}
                  aria-label={
                    available
                      ? t("product.sizeAria", { size: option })
                      : t("product.sizeSoldOut", { size: option })
                  }
                  onClick={() => {
                    setSize(option);
                    setSizeError(false);
                  }}
                  className={cn(
                    "flex h-10 items-center justify-center rounded-lg border text-sm transition",
                    available
                      ? "border-[#cdc7d9] hover:border-[#16121f]"
                      : "cursor-not-allowed border-[#e7e2ef] text-[#cdc7d9] line-through",
                    selected && "border-[#16121f] bg-[#16121f] text-white",
                  )}
                >
                  {option}
                </button>
              );
            })}
          </div>
          <AnimatePresence>
            {sizeError && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-2 text-sm text-red-600"
              >
                {t("product.chooseSizeFirst")}
              </motion.p>
            )}
          </AnimatePresence>
        </fieldset>

        {soldOut ? (
          <RestockForm slug={product.slug} name={product.name} />
        ) : (
          <>
            <div className="mt-5 flex gap-2">
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                className="h-11 w-[92px] shrink-0 rounded-lg border-[#cdc7d9] px-0 text-sm"
              />
              <button
                type="button"
                onClick={addToBag}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-[#16121f] text-sm font-medium transition-colors hover:bg-[#16121f] hover:text-white"
              >
                {t("product.addToCart")} <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={buyNow}
              className="bg-brand mt-2 h-11 w-full rounded-lg text-sm font-medium text-white transition-colors hover:bg-[#6a3ee6]"
            >
              {t("product.buyNow")}
            </button>
          </>
        )}

        <div className="mt-8">
          <div
            role="tablist"
            aria-label={t("product.info")}
            className="flex gap-6 border-b border-[#e7e2ef] text-sm"
          >
            {TABS.map((name) => (
              <button
                key={name}
                role="tab"
                type="button"
                aria-selected={tab === name}
                onClick={() => setTab(name)}
                className={cn(
                  "-mb-px border-b-2 pb-2 text-left text-[#5c5668] transition-colors",
                  tab === name
                    ? "border-[#16121f] text-[#16121f]"
                    : "border-transparent hover:text-[#16121f]",
                )}
              >
                {t(TAB_KEYS[name])}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="pt-5 text-base leading-relaxed text-[#3b3546]">
            {tab === "Product Details" && (
              <>
                <p>{copy.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {copy.details.map((detail) => (
                    <li key={detail} className="flex gap-2">
                      <Check className="text-brand mt-1 size-4 shrink-0" /> {detail}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {tab === "Size Guide" && (
              <>
                <p className="text-sm">{t("product.sizeGuideIntro")}</p>
                <table className="mt-4 w-full text-left text-sm">
                  <thead className="bg-[#e9eaee]">
                    <tr>
                      {(
                        ["product.size", "product.chest", "product.waist", "product.hip"] as const
                      ).map((h) => (
                        <th key={h} className="px-3 py-2 font-medium">
                          {t(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE.map((row) => (
                      <tr key={row.size} className="border-b border-[#e7e2ef]">
                        <td className="px-3 py-2 font-medium">{row.size}</td>
                        <td className="px-3 py-2">{row.chest}</td>
                        <td className="px-3 py-2">{row.waist}</td>
                        <td className="px-3 py-2">{row.hip}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}
            {tab === "Shipping & Returns" && (
              <ul className="space-y-2">
                <li>{t("product.shipping1")}</li>
                <li>{t("product.shipping2")}</li>
                <li>{t("product.shipping3", { days: POLICY.returnWindowDays })}</li>
                <li className="flex gap-4 pt-1 text-sm">
                  <Link
                    href="/shipping-details"
                    className="text-brand underline underline-offset-4"
                  >
                    {t("product.shippingDetails")}
                  </Link>
                  <Link
                    href="/returns-exchanges"
                    className="text-brand underline underline-offset-4"
                  >
                    {t("product.returnsExchanges")}
                  </Link>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
