import { FadeIn } from "./ui/FadeIn";

const skills = [
  {
    num: "01",
    name: "Front-end",
    desc: "Experienced in developing web projects using HTML, SCSS, JavaScript, ReactJS, and React Native, creating responsive, interactive, and user-friendly interfaces.",
  },
  {
    num: "02",
    name: "Back-end",
    desc: "Basic experience in backend development using Node.js and Express, with understanding of RESTful APIs and server-side application structure.",
  },
  {
    num: "03",
    name: "Database",
    desc: "Basic experience with SQL Server and MongoDB for database design, data management, and application integration.",
  },
  {
    num: "04",
    name: "AI Tools",
    desc: "Experience using AI tools such as Gemini, Claude, GitHub Copilot, and ChatGPT to support coding, debugging, content generation, and improving development workflow efficiency. Familiar with leveraging AI-assisted tools to enhance productivity and problem-solving during software development.",
  },
  {
    num: "05",
    name: "Soft Skills",
    desc: "Good communication and teamwork skills with the ability to collaborate effectively in group projects. Strong problem-solving mindset, adaptability, and willingness to learn new technologies and improve continuously.",
  },
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 pb-28 sm:py-24 md:py-32 relative z-10 -mt-10"
      style={{
        marginTop: "3rem",
      }}
    >
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2 className="text-[#D7E2EA] font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none">
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col w-full">
        {skills.map((skill, index) => (
          <FadeIn
            key={skill.num}
            delay={index * 0.1}
            className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[rgba(255,255,255,0.15)] last:border-b-0 "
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
