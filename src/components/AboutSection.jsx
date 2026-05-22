import { FadeIn } from "./ui/FadeIn";
import { AnimatedText } from "./ui/AnimatedText";
import { ContactButton } from "./ui/ContactButton";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center px-5 sm:px-8 md:px-10 py-20 bg-[#0C0C0C] overflow-hidden"
    >
      {/* Top Left Moon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="Moon 3D"
          className="w-full h-auto"
        />
      </FadeIn>

      {/* Bottom Left 3D Object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] w-[100px] sm:w-[140px] md:w-[180px] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D Object"
          className="w-full h-auto"
        />
      </FadeIn>

      {/* Top Right Lego */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] w-[120px] sm:w-[160px] md:w-[210px] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="Lego 3D"
          className="w-full h-auto"
        />
      </FadeIn>

      {/* Bottom Right Group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="hidden sm:block absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] w-[130px] sm:w-[170px] md:w-[220px] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D Group"
          className="w-full h-auto"
        />
      </FadeIn>

      <div
        className="relative z-10 flex flex-col items-center max-w-4xl mx-auto w-full"
        style={{
          marginTop: "2.5rem",
        }}
      >
        <FadeIn delay={0} y={40} className="mb-10 sm:mb-14 md:mb-16">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-center text-[clamp(3rem,12vw,160px)]">
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text="Hi, I'm Thanh Hiếu (aka Cobra) — a recent graduate and Front-end Developer passionate about building modern, responsive, and user-friendly web applications. During my learning journey and through several personal and academic projects, I have gained practical experience working with front-end technologies and turning ideas into functional products.

I enjoy creating clean interfaces, improving user experience, and continuously exploring new technologies to strengthen my development skills. I have experience working on different projects where I learned not only technical implementation but also problem-solving, teamwork, and adapting to real development workflows.

Currently, I am looking for opportunities to start my professional career as a Front-end Developer, contribute to meaningful products, and continue growing as a developer. I’m always eager to learn, take on new challenges, and bring value through both code and creativity."
          className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-4xl px-4 whitespace-pre-wrap text-[clamp(1rem,2vw,1.35rem)] mb-12 sm:mb-20 md:mb-24"
        />

        <ContactButton className="mt-8 sm:mt-12" />
      </div>
    </section>
  );
}
