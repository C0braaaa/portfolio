import { FadeIn } from "./ui/FadeIn";

const skills = [
  {
    num: "01",
    name: "Front-end",
    desc: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.",
  },
  {
    num: "02",
    name: "Back-end",
    desc: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.",
  },
  {
    num: "03",
    name: "Database",
    desc: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.",
  },
  {
    num: "04",
    name: "AI Tools",
    desc: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.",
  },
  {
    num: "05",
    name: "Soft Skills",
    desc: "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.",
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 pb-28 sm:py-24 md:py-32 relative z-10 -mt-10"
    >
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2 className="text-[#D7E2EA] font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none">
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col">
        {skills.map((skill, index) => (
          <FadeIn
            key={skill.num}
            delay={index * 0.1}
            className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[rgba(255,255,255,0.15)] last:border-b-0"
          >
            <div className="text-[#D7E2EA] font-black leading-none text-[clamp(3.5rem,10vw,140px)] md:w-[150px] lg:w-[200px] shrink-0">
              {skill.num}
            </div>
            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-[#D7E2EA] font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)]">
                {skill.name}
              </h3>
              <p className="text-[#D7E2EA] font-light leading-relaxed max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] opacity-60">
                {skill.desc}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
