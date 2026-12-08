import { T } from "@/components/ui/t";
import { Reveal } from "@/components/ui/reveal";

export function SectionIntro({ title, body }: { title?: string; body?: string }) {
  return (
    <Reveal className="max-w-[979px]">
      <h2 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.2] font-bold">
        {title ?? <T k="home.introTitle" />}
      </h2>
      <p className="mt-3 text-base leading-[1.6] md:mt-4 md:text-lg">
        {body ?? <T k="home.introBody" />}
      </p>
    </Reveal>
  );
}
