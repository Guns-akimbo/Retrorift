"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Controller,
  useFieldArray,
  useForm,
  useWatch,
  type FieldError,
  type UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowDown, ArrowUp, ExternalLink, Languages, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import {
  BLOG_LANGS,
  LANG_NAMES,
  emptyTranslation,
  englishKey,
  isImageSrc,
  newBlockId,
  translationState,
  useAdminBlog,
  type AdminBlock,
  type AdminPost,
  type BlogLang,
} from "@/store/admin-blog";
import { uniqueSlug } from "@/store/admin-catalog";
import { AUTO_TRANSLATE_AVAILABLE, translateFromEnglish } from "@/lib/translate";
import { useHydrated } from "@/hooks/use-hydrated";
import { AdminBody, Panel } from "@/components/admin/admin-header";
import { ConfirmDialog } from "@/components/admin/confirm-dialog";
import {
  Badge,
  Button,
  Field,
  PageTabs,
  SaveBar,
  Segmented,
  TextArea,
  TextInput,
} from "@/components/admin/ui";
import { EditorTop, NotFound, Section } from "@/components/admin/products/editor-parts";
import { ImageSourceField } from "./image-source-field";

// --- Form schema ---

const required = (message: string) => z.string().trim().min(1, message);
const imageSrc = z
  .string()
  .trim()
  .min(1, "Add an image")
  .refine(isImageSrc, "Use an https:// link or upload an image");
const imageAlt = required("Describe the image for people who can't see it");

const blockSchema = z.discriminatedUnion("type", [
  z.object({
    id: z.string(),
    type: z.enum(["h2", "h3", "p"]),
    text: required("Write something here, or remove the block"),
  }),
  z.object({ id: z.string(), type: z.literal("image"), src: imageSrc, alt: imageAlt }),
  z.object({
    id: z.string(),
    type: z.literal("pair"),
    images: z.array(z.object({ src: imageSrc, alt: imageAlt })).length(2),
  }),
]);

const translationSchema = z.object({
  status: z.enum(["missing", "needs-review", "reviewed"]),
  sourceKey: z.string(),
  title: z.string(),
  excerpt: z.string(),
  imageAlt: z.string(),
  caption: z.string(),
  // Typed by hand in any order, so an array can have gaps; cleaned up on save
  blocks: z.custom<Record<string, string[]>>(() => true),
});

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const makeSchema = (taken: string[]) =>
  z.object({
    title: required("Give the post a title"),
    slug: z
      .string()
      .trim()
      .min(1, "Add a web address")
      .regex(SLUG, "Use lowercase letters, numbers and single hyphens only")
      .refine((s) => !taken.includes(s), "Another post already uses this address"),
    date: z.string().min(1, "Pick a date"),
    excerpt: required("Write a short summary for the blog page"),
    image: imageSrc,
    imageAlt,
    caption: z.string().trim(),
    status: z.enum(["published", "draft"]),
    body: z.array(blockSchema).min(1, "Add at least one block"),
    translations: z.object({ fr: translationSchema, es: translationSchema }),
  });

type Values = z.infer<ReturnType<typeof makeSchema>>;
type Form = UseFormReturn<Values>;
type Tab = "en" | BlogLang;

const BLOCK_LABELS: Record<AdminBlock["type"], string> = {
  h2: "Heading",
  h3: "Subheading",
  p: "Paragraph",
  image: "Image",
  pair: "Image pair",
};

const blankPost = (): AdminPost => ({
  slug: "",
  title: "",
  date: new Date().toISOString().slice(0, 10),
  excerpt: "",
  image: "",
  imageAlt: "",
  caption: "",
  body: [{ id: newBlockId(), type: "p", text: "" }],
  status: "draft",
  updatedAt: "",
  translations: { fr: emptyTranslation(), es: emptyTranslation() },
});

const toValues = ({ updatedAt, ...post }: AdminPost): Values => {
  void updatedAt;
  return post;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Create or edit a blog post and its translations. `slug` undefined = new post. */
export function BlogEditor({ slug }: { slug?: string }) {
  const hydrated = useHydrated();
  const posts = useAdminBlog((s) => s.posts);
  if (!hydrated) return <div className="min-h-[60vh]" />;
  const existing = slug ? posts.find((p) => p.slug === slug) : undefined;
  if (slug && !existing) return <NotFound back="/admin/blog" backLabel="Blog" noun="post" />;
  return <EditorForm key={slug ?? "new"} initial={existing} />;
}

function EditorForm({ initial }: { initial?: AdminPost }) {
  const isNew = !initial;
  const router = useRouter();
  const posts = useAdminBlog((s) => s.posts);
  const savePost = useAdminBlog((s) => s.savePost);
  const removePost = useAdminBlog((s) => s.removePost);
  const [defaults] = useState<Values>(() => toValues(initial ?? blankPost()));
  const taken = useMemo(
    () => ["new", ...posts.filter((p) => p.slug !== initial?.slug).map((p) => p.slug)],
    [posts, initial?.slug],
  );
  const schema = useMemo(() => makeSchema(taken), [taken]);
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: defaults });
  const {
    control,
    handleSubmit,
    setValue,
    formState: { isDirty },
  } = form;
  const current = useWatch({ control }) as Values;

  const [tab, setTab] = useState<Tab>("en");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState<Values | null>(null);
  const [discarding, setDiscarding] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const leave = () => router.push("/admin/blog");

  const save = async (v: Values) => {
    setSaving(true);
    await wait(400);
    // Drop translated text for blocks that no longer exist
    const ids = new Set(v.body.map((b) => b.id));
    const translations = Object.fromEntries(
      BLOG_LANGS.map((lang) => {
        const t = v.translations[lang];
        const blocks = Object.fromEntries(
          Object.entries(t.blocks)
            .filter(([id]) => ids.has(id))
            .map(([id, texts]) => [id, Array.from(texts, (text) => text ?? "")]),
        );
        return [lang, { ...t, blocks }];
      }),
    ) as AdminPost["translations"];
    try {
      savePost({ ...v, translations, updatedAt: "" }, initial?.slug);
    } catch {
      setSaving(false);
      toast.error("This browser's storage is full", {
        description: "Use image links instead of uploads, or make the uploaded images smaller.",
      });
      return;
    }
    toast.success(
      isNew
        ? v.status === "published"
          ? `"${v.title}" published`
          : `"${v.title}" saved as a draft`
        : "Post saved",
    );
    leave();
  };

  const onValid = (v: Values) => {
    const goingLive = v.status === "published" && initial?.status !== "published";
    const notReady = BLOG_LANGS.some((lang) => v.translations[lang].status !== "reviewed");
    if (goingLive && notReady) return setPublishing(v);
    void save(v);
  };
  const onInvalid = () => {
    setTab("en");
    toast.error("Check the highlighted fields");
    setTimeout(() => {
      const el = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
    }, 60);
  };

  const states = Object.fromEntries(
    BLOG_LANGS.map((lang) => [lang, translationState(current, current.translations[lang])]),
  ) as Record<BlogLang, ReturnType<typeof translationState>>;
  const shortLabel = (lang: BlogLang) =>
    states[lang].englishChanged ? "English changed" : states[lang].label;
  const unreviewed = BLOG_LANGS.filter((lang) => current.translations[lang].status !== "reviewed");

  return (
    <form onSubmit={handleSubmit(onValid, onInvalid)} noValidate>
      <EditorTop
        back="/admin/blog"
        backLabel="Blog"
        title={isNew ? "New post" : initial.title || "Untitled post"}
        subtitle={
          isNew ? (
            "Write the post in English. Add French and Spanish versions from their tabs."
          ) : (
            <>
              Last updated{" "}
              {new Date(initial.updatedAt).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </>
          )
        }
        actions={
          !isNew && (
            <>
              {initial.status === "published" && (
                <Link
                  href={`/blog/${initial.slug}`}
                  target="_blank"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#ddd7e6] bg-white px-5 text-sm font-medium hover:border-[#16121f]"
                >
                  <ExternalLink className="size-4" /> View in shop
                </Link>
              )}
              <Button
                type="button"
                variant="secondary"
                onClick={() => setDeleting(true)}
                className="text-red-600 hover:border-red-600"
              >
                <Trash2 className="size-4" /> Delete
              </Button>
            </>
          )
        }
      />
      <AdminBody>
        <PageTabs
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "en", label: "English" },
            ...BLOG_LANGS.map((lang) => ({
              id: lang,
              label: `${LANG_NAMES[lang]} · ${shortLabel(lang)}`,
            })),
          ]}
        />

        <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-4">
            {tab === "en" ? (
              <EnglishFields
                form={form}
                current={current}
                isNew={isNew}
                onTitle={(title) => {
                  if (!slugTouched) setValue("slug", uniqueSlug(title, taken));
                }}
                onSlugEdit={() => setSlugTouched(true)}
              />
            ) : (
              <TranslationFields key={tab} lang={tab} form={form} current={current} />
            )}
          </div>

          <div className="min-w-0 space-y-4 xl:sticky xl:top-6 xl:self-start">
            <Panel title="Publishing">
              <div className="space-y-3 px-5 pt-4 pb-5">
                <Controller
                  control={control}
                  name="status"
                  render={({ field }) => (
                    <Segmented
                      label="Visibility"
                      value={field.value}
                      onChange={field.onChange}
                      options={[
                        { id: "published", label: "Published" },
                        { id: "draft", label: "Draft" },
                      ]}
                    />
                  )}
                />
                <p className="text-xs text-[#9b95ab]">
                  {current.status === "published"
                    ? "Shoppers can read this post on the blog."
                    : "Only you can see drafts. They don't appear on the blog."}
                </p>
              </div>
            </Panel>

            <Panel title="Translations">
              <ul className="space-y-2 px-5 pt-3 pb-5">
                {BLOG_LANGS.map((lang) => (
                  <li key={lang}>
                    <button
                      type="button"
                      onClick={() => setTab(lang)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#f3f0f7] px-3 py-2.5 text-left hover:border-[#ddd7e6]"
                    >
                      <span className="text-sm">{LANG_NAMES[lang]}</span>
                      <Badge tone={states[lang].tone}>{shortLabel(lang)}</Badge>
                    </button>
                  </li>
                ))}
                <li className="pt-1 text-xs text-[#9b95ab]">
                  Readers see the English version, with a short note, until a translation is marked
                  Reviewed.
                </li>
              </ul>
            </Panel>
          </div>
        </div>

        <SaveBar
          dirty={isDirty}
          isNew={isNew}
          saving={saving}
          onCancel={() => (isDirty ? setDiscarding(true) : leave())}
          saveLabel={
            isNew
              ? current.status === "published"
                ? "Publish post"
                : "Save draft"
              : "Save changes"
          }
        />
      </AdminBody>

      <ConfirmDialog
        open={!!publishing}
        title="Publish without every translation?"
        body={
          <>
            {unreviewed.map((l) => LANG_NAMES[l]).join(" and ")} readers will see the English
            version with a note that the article isn&apos;t available in their language yet. You can
            add and review translations after publishing.
          </>
        }
        confirmLabel="Publish anyway"
        onConfirm={() => publishing && void save(publishing)}
        onClose={() => setPublishing(null)}
      />
      <ConfirmDialog
        open={discarding}
        tone="danger"
        title="Discard changes?"
        body="Your edits to this post and its translations will be lost."
        confirmLabel="Discard"
        onConfirm={leave}
        onClose={() => setDiscarding(false)}
      />
      <ConfirmDialog
        open={deleting}
        tone="danger"
        title={`Delete "${initial?.title ?? "post"}"?`}
        body="The post and its translations are removed from the blog. This can't be undone."
        confirmLabel="Delete post"
        onConfirm={() => {
          if (!initial) return;
          removePost(initial.slug);
          toast.success(`"${initial.title}" deleted`);
          leave();
        }}
        onClose={() => setDeleting(false)}
      />
    </form>
  );
}

// --- English (source) tab ---

type BlockErrors = {
  text?: FieldError;
  src?: FieldError;
  alt?: FieldError;
  images?: { src?: FieldError; alt?: FieldError }[];
};

function EnglishFields({
  form,
  current,
  isNew,
  onTitle,
  onSlugEdit,
}: {
  form: Form;
  current: Values;
  isNew: boolean;
  onTitle: (title: string) => void;
  onSlugEdit: () => void;
}) {
  const {
    register,
    control,
    formState: { errors },
  } = form;
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "body",
    keyName: "_key",
  });
  const blockErrors = (errors.body ?? []) as BlockErrors[];
  const bodyError = errors.body?.root?.message ?? errors.body?.message;

  const add = (type: AdminBlock["type"]) => {
    const id = newBlockId();
    append(
      type === "image"
        ? { id, type, src: "", alt: "" }
        : type === "pair"
          ? {
              id,
              type,
              images: [
                { src: "", alt: "" },
                { src: "", alt: "" },
              ],
            }
          : { id, type, text: "" },
    );
  };

  return (
    <>
      <Section title="Details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Title"
            htmlFor="post-title"
            error={errors.title?.message}
            className="sm:col-span-2"
          >
            <TextInput
              id="post-title"
              placeholder="e.g. Five Ways to Style a Hoodie"
              aria-invalid={!!errors.title}
              {...register("title", { onChange: (e) => onTitle(e.target.value) })}
            />
          </Field>
          <Field
            label="Web address"
            htmlFor="post-slug"
            error={errors.slug?.message}
            hint={
              isNew
                ? `retrorift.ng/blog/${current.slug || "…"} · made from the title; you can change it.`
                : "Changing it breaks links people have already shared."
            }
          >
            <TextInput
              id="post-slug"
              prefix="/"
              aria-invalid={!!errors.slug}
              {...register("slug", { onChange: onSlugEdit })}
            />
          </Field>
          <Field label="Date" htmlFor="post-date" error={errors.date?.message}>
            <TextInput
              id="post-date"
              type="date"
              aria-invalid={!!errors.date}
              {...register("date")}
            />
          </Field>
          <Field
            label="Summary"
            htmlFor="post-excerpt"
            error={errors.excerpt?.message}
            hint="Shown on the blog page and in search results. One or two sentences."
            className="sm:col-span-2"
          >
            <TextArea
              id="post-excerpt"
              aria-invalid={!!errors.excerpt}
              className="min-h-[80px]"
              {...register("excerpt")}
            />
          </Field>
        </div>
      </Section>

      <Section title="Cover image" description="Shown at the top of the post and on its card.">
        <div className="space-y-4">
          <Controller
            control={control}
            name="image"
            render={({ field }) => (
              <ImageSourceField
                id="post-image"
                value={field.value}
                onChange={field.onChange}
                error={errors.image?.message}
                aspect="aspect-[1440/722]"
              />
            )}
          />
          <Field
            label="Alt text"
            htmlFor="post-image-alt"
            error={errors.imageAlt?.message}
            hint="Describe the photo for people using screen readers."
          >
            <TextInput
              id="post-image-alt"
              aria-invalid={!!errors.imageAlt}
              {...register("imageAlt")}
            />
          </Field>
          <Field label="Caption" htmlFor="post-caption" optional>
            <TextInput id="post-caption" {...register("caption")} />
          </Field>
        </div>
      </Section>

      <Section
        title="Body"
        description="The article, block by block. Use the arrows to change the order."
      >
        {bodyError && (
          <p role="alert" className="mb-3 text-sm text-red-600">
            {bodyError}
          </p>
        )}
        <ol className="space-y-3">
          {fields.map((block, i) => {
            const err = blockErrors[i] ?? {};
            return (
              <li key={block._key} className="rounded-xl border border-[#ede9f3] bg-[#fdfcfe] p-3">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-medium text-[#5c5668]">
                    {i + 1}. {BLOCK_LABELS[block.type]}
                  </span>
                  <span className="ml-auto" />
                  <IconButton
                    label={`Move block ${i + 1} up`}
                    disabled={i === 0}
                    onClick={() => move(i, i - 1)}
                  >
                    <ArrowUp className="size-3.5" />
                  </IconButton>
                  <IconButton
                    label={`Move block ${i + 1} down`}
                    disabled={i === fields.length - 1}
                    onClick={() => move(i, i + 1)}
                  >
                    <ArrowDown className="size-3.5" />
                  </IconButton>
                  <IconButton label={`Remove block ${i + 1}`} danger onClick={() => remove(i)}>
                    <X className="size-3.5" />
                  </IconButton>
                </div>
                <div className="mt-2">
                  {block.type === "p" ? (
                    <BlockError error={err.text}>
                      <TextArea
                        aria-label={`Paragraph ${i + 1}`}
                        aria-invalid={!!err.text}
                        className="min-h-[110px]"
                        {...register(`body.${i}.text`)}
                      />
                    </BlockError>
                  ) : block.type === "h2" || block.type === "h3" ? (
                    <BlockError error={err.text}>
                      <TextInput
                        aria-label={`${BLOCK_LABELS[block.type]} ${i + 1}`}
                        aria-invalid={!!err.text}
                        className={block.type === "h2" ? "font-semibold" : "font-medium"}
                        {...register(`body.${i}.text`)}
                      />
                    </BlockError>
                  ) : block.type === "image" ? (
                    <BlockImage
                      form={form}
                      src={`body.${i}.src`}
                      alt={`body.${i}.alt`}
                      errors={err}
                      label={`Image ${i + 1}`}
                    />
                  ) : (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[0, 1].map((k) => (
                        <BlockImage
                          key={k}
                          form={form}
                          src={`body.${i}.images.${k}.src`}
                          alt={`body.${i}.images.${k}.alt`}
                          errors={err.images?.[k] ?? {}}
                          label={`Image ${i + 1}${k === 0 ? "a" : "b"}`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(BLOCK_LABELS) as AdminBlock["type"][]).map((type) => (
            <Button
              key={type}
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => add(type)}
            >
              + {BLOCK_LABELS[type]}
            </Button>
          ))}
        </div>
      </Section>
    </>
  );
}

type ImagePath = `body.${number}.src` | `body.${number}.images.${number}.src`;
type AltPath = `body.${number}.alt` | `body.${number}.images.${number}.alt`;

function BlockImage({
  form,
  src,
  alt,
  errors,
  label,
}: {
  form: Form;
  src: ImagePath;
  alt: AltPath;
  errors: { src?: FieldError; alt?: FieldError };
  label: string;
}) {
  return (
    <div className="space-y-2">
      <Controller
        control={form.control}
        name={src}
        render={({ field }) => (
          <ImageSourceField
            id={`${src}-input`}
            value={field.value as string}
            onChange={field.onChange}
            error={errors.src?.message}
            label={label}
          />
        )}
      />
      <BlockError error={errors.alt}>
        <TextInput
          placeholder="Alt text: describe the photo"
          aria-label={`${label} alt text`}
          aria-invalid={!!errors.alt}
          {...form.register(alt)}
        />
      </BlockError>
    </div>
  );
}

function BlockError({ error, children }: { error?: FieldError; children: React.ReactNode }) {
  return (
    <>
      {children}
      {error?.message && (
        <p role="alert" className="mt-1.5 text-sm text-red-600">
          {error.message}
        </p>
      )}
    </>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={
        danger
          ? "grid size-8 place-items-center rounded-md text-[#9b95ab] hover:bg-[#fdecec] hover:text-red-600"
          : "grid size-8 place-items-center rounded-md text-[#5c5668] hover:bg-[#f3f0f7] disabled:opacity-30"
      }
    >
      {children}
    </button>
  );
}

// --- French / Spanish tabs ---

function TranslationFields({
  lang,
  form,
  current,
}: {
  lang: BlogLang;
  form: Form;
  current: Values;
}) {
  const { register, setValue, getValues } = form;
  const name = LANG_NAMES[lang];
  const t = current.translations[lang];
  const state = translationState(current, t);
  const [translating, setTranslating] = useState(false);
  const [replacing, setReplacing] = useState(false);
  const opts = { shouldDirty: true } as const;

  // Typing into a missing translation starts it, measured against today's English
  const touch = () => {
    if (getValues(`translations.${lang}.status`) !== "missing") return;
    setValue(`translations.${lang}.status`, "needs-review", opts);
    setValue(`translations.${lang}.sourceKey`, englishKey(getValues()), opts);
  };
  const field = (path: `translations.${BlogLang}.${string}`) =>
    register(path as `translations.${BlogLang}.title`, { onChange: touch });

  const runTranslate = async () => {
    setTranslating(true);
    const english = getValues();
    const result = await translateFromEnglish(english, lang);
    setValue(`translations.${lang}.title`, result.title, opts);
    setValue(`translations.${lang}.excerpt`, result.excerpt, opts);
    setValue(`translations.${lang}.imageAlt`, result.imageAlt, opts);
    setValue(`translations.${lang}.caption`, result.caption, opts);
    for (const [id, texts] of Object.entries(result.blocks))
      texts.forEach((text, k) => setValue(`translations.${lang}.blocks.${id}.${k}`, text, opts));
    setValue(`translations.${lang}.status`, "needs-review", opts);
    setValue(`translations.${lang}.sourceKey`, englishKey(english), opts);
    setTranslating(false);
    toast.success(
      AUTO_TRANSLATE_AVAILABLE
        ? `${name} draft ready to review`
        : `English text copied into the ${name} fields`,
      {
        description: AUTO_TRANSLATE_AVAILABLE
          ? "Check every field, then mark it as reviewed."
          : "Automatic translation switches on once the backend is connected. Translate each field by hand, then mark it as reviewed.",
      },
    );
  };

  const markReviewed = () => {
    if (!getValues(`translations.${lang}.title`).trim()) {
      toast.error(`Add the ${name} title first`);
      return;
    }
    setValue(`translations.${lang}.status`, "reviewed", opts);
    setValue(`translations.${lang}.sourceKey`, englishKey(getValues()), opts);
    toast.success(`${name} marked as reviewed`, {
      description: "It goes live with the post when you save.",
    });
  };

  const hasText = !!(t.title || t.excerpt || Object.keys(t.blocks).length);

  return (
    <>
      <Panel>
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-medium">{name}</h2>
              <Badge tone={state.tone}>{state.label}</Badge>
            </div>
            <p className="mt-1 text-sm text-[#5c5668]">
              {state.status === "missing"
                ? `No ${name} version yet. ${name} readers see the English post with a note that it isn't available in their language yet.`
                : state.englishChanged
                  ? "The English has changed since this translation was last checked. Compare each field with the English, then mark it as reviewed again."
                  : state.status === "reviewed"
                    ? `${name} readers see this version.`
                    : `${name} readers keep seeing the English until this is marked as reviewed.`}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              loading={translating}
              onClick={() => (hasText ? setReplacing(true) : void runTranslate())}
            >
              {!translating && <Languages className="size-4" />} Translate from English
            </Button>
            {(state.status !== "reviewed" || state.englishChanged) && (
              <Button type="button" size="sm" onClick={markReviewed}>
                Mark as reviewed
              </Button>
            )}
          </div>
        </div>
        {!AUTO_TRANSLATE_AVAILABLE && (
          <p className="mx-5 mb-5 rounded-xl border border-dashed border-[#c3b0fa] bg-[#faf8ff] px-3 py-2.5 text-xs text-[#5c5668]">
            Automatic translation switches on once the backend is connected. Until then,
            &ldquo;Translate from English&rdquo; copies the English text into the fields below so
            you can translate each one by hand.
          </p>
        )}
      </Panel>

      <Section title="Details" description="Images are shared with the English post.">
        <div className="space-y-4">
          <Translated label="Title" english={current.title} htmlFor={`${lang}-title`}>
            <TextInput id={`${lang}-title`} {...field(`translations.${lang}.title`)} />
          </Translated>
          <Translated label="Summary" english={current.excerpt} htmlFor={`${lang}-excerpt`}>
            <TextArea
              id={`${lang}-excerpt`}
              className="min-h-[80px]"
              {...field(`translations.${lang}.excerpt`)}
            />
          </Translated>
          <Translated label="Cover alt text" english={current.imageAlt} htmlFor={`${lang}-alt`}>
            <TextInput id={`${lang}-alt`} {...field(`translations.${lang}.imageAlt`)} />
          </Translated>
          {current.caption && (
            <Translated label="Caption" english={current.caption} htmlFor={`${lang}-caption`}>
              <TextInput id={`${lang}-caption`} {...field(`translations.${lang}.caption`)} />
            </Translated>
          )}
        </div>
      </Section>

      <Section title="Body" description="Same blocks, same order as the English.">
        <ol className="space-y-3">
          {current.body.map((block, i) => {
            const texts =
              block.type === "image"
                ? [block.alt]
                : block.type === "pair"
                  ? block.images.map((img) => img.alt)
                  : [block.text];
            return (
              <li key={block.id} className="rounded-xl border border-[#ede9f3] bg-[#fdfcfe] p-3">
                <p className="text-xs font-medium text-[#5c5668]">
                  {i + 1}. {BLOCK_LABELS[block.type]}
                  {(block.type === "image" || block.type === "pair") && " · alt text"}
                </p>
                <div className="mt-2 space-y-3">
                  {texts.map((english, k) => {
                    const id = `${lang}-${block.id}-${k}`;
                    const path = `translations.${lang}.blocks.${block.id}.${k}` as const;
                    return (
                      <Translated key={k} english={english} htmlFor={id}>
                        {block.type === "p" ? (
                          <TextArea id={id} className="min-h-[110px]" {...field(path)} />
                        ) : (
                          <TextInput id={id} {...field(path)} />
                        )}
                      </Translated>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      <ConfirmDialog
        open={replacing}
        tone="danger"
        title={`Replace the ${name} text?`}
        body={`Every ${name} field is overwritten and the translation goes back to Needs review.`}
        confirmLabel="Replace"
        onConfirm={() => void runTranslate()}
        onClose={() => setReplacing(false)}
      />
    </>
  );
}

/** A translation input with the English it translates shown above it. */
function Translated({
  label,
  english,
  htmlFor,
  children,
}: {
  label?: string;
  english: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {label && (
        <label htmlFor={htmlFor} className="text-sm font-medium text-[#3b3546]">
          {label}
        </label>
      )}
      <p className="mt-1.5 rounded-lg bg-[#f7f5fa] px-3 py-2 text-xs leading-relaxed whitespace-pre-line text-[#5c5668]">
        <span className="mr-1.5 font-medium text-[#9b95ab]">EN</span>
        {english || <span className="text-[#b6b0c4]">Empty in English</span>}
      </p>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
