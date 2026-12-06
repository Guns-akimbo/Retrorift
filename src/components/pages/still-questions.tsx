import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";

export function StillQuestions() {
  return (
    <Reveal className="mt-16 md:mt-20">
      <h2 className="font-display text-[clamp(1.75rem,3vw,2.25rem)] font-bold text-[#2c1a6b]">
        Still have questions?
      </h2>
      <p className="mt-2 text-base md:text-lg">
        Can&apos;t find what you&apos;re looking for? Get in touch and we&apos;ll be happy to help.
      </p>
      <ButtonLink href="/contact-us" className="mt-6 h-[50px] w-full rounded-lg sm:w-[354px]">
        Contact Us
      </ButtonLink>
    </Reveal>
  );
}
