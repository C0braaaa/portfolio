import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Char = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="opacity-0">{char === " " ? "\u00A0" : char}</span>
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
};

export function AnimatedText({ text, className = "" }) {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(/(\s+)/);
  const totalChars = text.length;
  let charIndex = 0;

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, wordIdx) => {
        if (/\s+/.test(word)) {
          return (
            <span key={wordIdx}>
              {word.split("").map((char, i) => {
                const currentIndex = charIndex++;
                if (char === "\n") return <br key={currentIndex} />;
                return <span key={currentIndex}> </span>;
              })}
            </span>
          );
        } else {
          return (
            <span key={wordIdx} className="inline-block">
              {word.split("").map((char, i) => {
                const currentIndex = charIndex++;
                const start = currentIndex / totalChars;
                const end = start + 1 / totalChars;
                return (
                  <Char
                    key={currentIndex}
                    char={char}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
          );
        }
      })}
    </p>
  );
}
