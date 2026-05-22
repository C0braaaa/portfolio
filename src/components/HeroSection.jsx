import { FadeIn } from "./ui/FadeIn";
import { Magnet } from "./ui/Magnet";
import { ContactButton } from "./ui/ContactButton";

export function HeroSection() {
  return (
    <section className="min-h-[auto] sm:h-[100dvh] pt-12 sm:pt-20 md:pt-24 flex flex-col overflow-x-clip relative w-full">
      {/* Navbar */}
      {/* <FadeIn
        delay={0}
        y={-20}
        as="nav"
        className="fixed top-4 md:top-4 left-1/2 -translate-x-1/2 w-[90%] md:w-[50%] flex justify-center gap-8 md:gap-16 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] py-4 md:py-5 z-[100] bg-[#0C0C0C]/50 backdrop-blur-md rounded-2xl border-4 border-white/10 shadow-lg"
      >
        <a
          href="#about"
          className="hover:opacity-70 transition-opacity duration-200"
        >
          About
        </a>
        <a
          href="#skills"
          className="hover:opacity-70 transition-opacity duration-200"
        >
          Skills
        </a>
        <a
          href="#projects"
          className="hover:opacity-70 transition-opacity duration-200"
        >
          Projects
        </a>
        <a
          href="#contact"
          className="hover:opacity-70 transition-opacity duration-200"
        >
          Contact
        </a>
      </FadeIn> */}

      {/* Hero Heading */}
      <div className="overflow-hidden mt-10 sm:mt-4 md:-mt-5 z-20 pointer-events-none text-center px-4 sm:px-0">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-tight sm:leading-none text-[15.5vw] sm:whitespace-nowrap sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
            Hi, i&apos;m hieu
          </h1>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div
        className="relative flex-1 flex flex-col sm:flex-row justify-center sm:justify-between items-center sm:items-end pb-0 sm:pb-8 md:pb-10 z-30 gap-6 sm:gap-0 px-6 sm:px-10 order-2 sm:order-none mt-6 sm:mt-0"
        style={{
          paddingBottom: "clamp(1rem, 3vw, 3rem)",
          paddingLeft: "clamp(1rem, 3vw, 3rem)",
          paddingRight: "clamp(1rem, 3vw, 3rem)",
        }}
      >
        <FadeIn
          delay={0.35}
          y={20}
          className="max-w-[280px] sm:max-w-[220px] md:max-w-[260px] text-center sm:text-left"
        >
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.85rem,3vw,1.5rem)]">
            a Frontend developer focused on building high-performance and
            user-centric web applications.
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>

      {/* Hero Portrait */}
      <FadeIn
        delay={0.6}
        y={30}
        className="relative sm:absolute left-1/2 -translate-x-1/2 z-10 w-[220px] sm:w-[360px] md:w-[440px] lg:w-[520px] order-3 sm:order-none mt-6 sm:mt-0 sm:top-auto sm:translate-y-0 sm:bottom-0"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
        >
          <img
            src="https://res.cloudinary.com/dbx1xoswm/image/upload/v1779245375/a3dd48ef-e83b-4225-a908-fd77d9a41023-removebg-preview_kixyjv.png"
            alt="Jack Portrait"
            className="w-full h-auto object-contain"
          />
        </Magnet>
      </FadeIn>
    </section>
  );
}
