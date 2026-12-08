import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { T } from "@/components/ui/t";

export function StillQuestions() {
  return (
    <Reveal className="mt-16 md:mt-20">
      <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold text-[#2c1a6b]">
        <T k="stillQ.title" />
      </h2>
      <p className="mt-2 text-base md:text-lg">
        <T k="stillQ.body" />
      </p>
      <ButtonLink href="/contact-us" className="mt-6 h-[50px] w-full rounded-lg sm:w-[354px]">
        <T k="stillQ.cta" />
      </ButtonLink>
    </Reveal>
  );
}
