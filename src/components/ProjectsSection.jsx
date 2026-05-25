import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FadeIn } from "./ui/FadeIn";
import { LiveProjectButton } from "./ui/LiveProjectButton";
import { ProjectModal } from "./ui/ProjectModal";

const projects = [
  {
    num: "01",
    cat: "FullStack",
    name: "CFlix Movie Streaming Website",
    description:
      "CFlix is ​​an online movie streaming platform that offers a smooth and intuitive cinematic experience. The application provides a rich movie library, supports searching, filtering by genre, and viewing detailed movie information. If you want to access the website, enter the key 114704 to gain access to the application.",
    technologies: [
      "ReactJS",
      "Node.js",
      "Express",
      "MongoDB",
      "SCSS",
      "JWT",
      "Axios",
      "Socket.IO",
    ],
    images: {
      col1_1:
        "https://res.cloudinary.com/dbx1xoswm/image/upload/v1779280586/c1d2db7c-3454-43d3-9558-090c5c6f215d.png",
      col1_2:
        "https://res.cloudinary.com/dbx1xoswm/image/upload/v1779280586/c1d2db7c-3454-43d3-9558-090c5c6f215d.png",
      col2: "https://res.cloudinary.com/dbx1xoswm/image/upload/v1779280586/c1d2db7c-3454-43d3-9558-090c5c6f215d.png",
    },
    href: "https://cflix-movie.vercel.app/",
  },
  // {
  //   num: "02",
  //   cat: "Cá nhân",
  //   name: "Nhận diện Thương hiệu Aura",
  //   description:
  //     "Aura Brand Identity là dự án thiết kế bộ nhận diện thương hiệu hoàn chỉnh. Bao gồm thiết kế logo, typography, bảng màu và các ứng dụng thực tế trên bao bì, danh thiếp và ấn phẩm truyền thông.",
  //   technologies: ["Figma", "Adobe Illustrator", "Photoshop"],
  //   images: {
  //     col1_1:
  //       "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85",
  //     col1_2:
  //       "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85",
  //     col2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85",
  //   },
  //   href: "#",
  // },
];

const Card = ({ project, index, progress, targetScale, onOpenModal }) => {
  const containerRef = useRef(null);

  const scale = useTransform(progress, [index * 0.25, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="h-[85vh] flex justify-center sticky top-24 md:top-32"
      style={{
        top: `calc(6rem + ${index * 28}px)`,
        cursor: "pointer",
        marginTop: "2.5rem",
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl mx-auto rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-6 md:gap-8 origin-top"
      >
        <div
          className="flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ paddingLeft: "1.3rem", paddingRight: "1.3rem" }}
        >
          <div className="flex items-center gap-6 md:gap-10">
            <span className="text-white font-black leading-none text-[clamp(3rem,10vw,140px)]">
              {project.num}
            </span>
            <div className="flex flex-col">
              <span className="text-[#D7E2EA] opacity-60 font-medium uppercase tracking-wider text-sm sm:text-base mb-1">
                {project.cat}
              </span>
              <h3 className="text-white font-medium uppercase text-[clamp(1.5rem,3vw,2.5rem)] leading-none">
                {project.name}
              </h3>
            </div>
          </div>
          <div className="self-start md:self-center">
            <LiveProjectButton onClick={onOpenModal} />
          </div>
        </div>

        <div
          className="flex flex-col md:flex-row gap-4 sm:gap-6 flex-1 min-h-0"
          style={{
            paddingLeft: "1.3rem",
            paddingRight: "1.3rem",
            paddingBottom: "1.5rem",
          }}
        >
          <div className="w-full md:w-[40%] flex flex-row md:flex-col gap-4 sm:gap-6">
            <img
              src={project.images.col1_1}
              alt={`${project.name} 1`}
              className="w-1/2 md:w-full object-cover rounded-[30px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: "clamp(100px, 20vh, 230px)" }}
            />
            <img
              src={project.images.col1_2}
              alt={`${project.name} 2`}
              className="w-1/2 md:w-full object-cover rounded-[30px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: "clamp(100px, 20vh, 340px)" }}
            />
          </div>
          <div className="w-full md:w-[60%] flex-1">
            <img
              src={project.images.col2}
              alt={`${project.name} 3`}
              className="w-full h-full object-cover rounded-[30px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ minHeight: "150px", maxHeight: "400px" }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export function ProjectsSection() {
  const containerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-32 pb-20 sm:pt-52 sm:pb-24 md:pt-48 md:pb-32"
    >
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28 mt-8 sm:mt-0">
        <h2
          className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] leading-none"
          style={{ marginTop: "2.5rem" }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="relative">
        {projects.map((project, i) => {
          const targetScale = 1 - (projects.length - 1 - i) * 0.03;
          return (
            <Card
              key={project.num}
              project={project}
              index={i}
              progress={scrollYProgress}
              targetScale={targetScale}
              onOpenModal={() => setSelectedProject(project)}
            />
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
