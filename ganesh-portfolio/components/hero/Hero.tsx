import { HeroContent } from "./HeroContent";
import { HeroEffects } from "./HeroEffects";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full max-w-full min-h-screen lg:h-screen lg:min-h-[720px] lg:max-h-[1100px] overflow-hidden bg-[#020814] flex items-center justify-center selection:bg-cyan-500/20"
    >
      <div aria-hidden="true" className="hero-background absolute inset-[-8px] bg-cover bg-center opacity-75 pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#020814]/95 via-[#020814]/70 to-[#020814]/25 pointer-events-none z-[1]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#020814]/65 via-transparent to-[#020814]/85 pointer-events-none z-[1]" />
      <div aria-hidden="true" className="absolute inset-0 tech-grid-pattern opacity-40 pointer-events-none z-[2]" />

      <HeroContent />
      <HeroEffects />
    </section>
  );
}
