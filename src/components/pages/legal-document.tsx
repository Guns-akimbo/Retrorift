import { Fragment } from "react";
import { PatternHero } from "@/components/pages/page-heroes";

// Renders the organisation's policy documents exactly as written in the Figma file.
// Text wrapped in **double asterisks** is shown in bold.

export type ListItem = string | { text: string; children: string[] };
export type DocBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "sub"; text: string }
  | { type: "ul"; items: ListItem[] }
  | { type: "slot"; id: string };

export const p = (text: string): DocBlock => ({ type: "p", text });
export const h = (text: string): DocBlock => ({ type: "h", text });
export const sub = (text: string): DocBlock => ({ type: "sub", text });
export const ul = (...items: ListItem[]): DocBlock => ({ type: "ul", items });
export const nest = (text: string, ...children: string[]): ListItem => ({ text, children });
export const slot = (id: string): DocBlock => ({ type: "slot", id });

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? (
          <strong key={i} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function LegalDocument({
  title,
  lastUpdated,
  lastUpdatedLabel = "Last updated",
  blocks,
  slots = {},
}: {
  title: string;
  lastUpdated: string;
  /** "Last updated" in the page's language. */
  lastUpdatedLabel?: string;
  blocks: DocBlock[];
  slots?: Record<string, React.ReactNode>;
}) {
  return (
    <>
      <PatternHero title={title} intro={`${lastUpdatedLabel}: ${lastUpdated}`} />
      <article className="mx-auto max-w-[2400px] px-4 py-14 text-base leading-relaxed text-[#16121f] md:px-[60px] md:py-20 md:text-lg">
        <div className="max-w-[1100px] space-y-3">
          {blocks.map((block, i) => {
            switch (block.type) {
              case "h":
                return (
                  <h2 key={i} className="font-display pt-6 text-lg font-bold md:text-xl">
                    {block.text}
                  </h2>
                );
              case "sub":
                return (
                  <h3 key={i} className="pt-2 font-semibold">
                    {block.text}
                  </h3>
                );
              case "p":
                return (
                  <p key={i}>
                    <Rich text={block.text} />
                  </p>
                );
              case "ul":
                return (
                  <ul key={i} className="list-disc space-y-1.5 pl-6">
                    {block.items.map((item, j) =>
                      typeof item === "string" ? (
                        <li key={j}>
                          <Rich text={item} />
                        </li>
                      ) : (
                        <li key={j}>
                          <Rich text={item.text} />
                          <ul className="mt-1.5 list-[circle] space-y-1.5 pl-6">
                            {item.children.map((child) => (
                              <li key={child}>
                                <Rich text={child} />
                              </li>
                            ))}
                          </ul>
                        </li>
                      ),
                    )}
                  </ul>
                );
              case "slot":
                return <Fragment key={i}>{slots[block.id]}</Fragment>;
            }
          })}
        </div>
      </article>
    </>
  );
}
