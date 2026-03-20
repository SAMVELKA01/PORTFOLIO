import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiVite,
  SiWebpack,
  SiRedhat,
  SiN8N,
  SiTypescript,
} from "react-icons/si";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("frontend");

  const skillCategories = {
    frontend: {
      title: "Frontend",
      skills: [
        { name: "React", icon: FaReact },
        { name: "JavaScript", icon: SiJavascript },
        { name: "Tailwind CSS", icon: SiTailwindcss },
        { name: "HTML5", icon: FaHtml5 },
        { name: "CSS3", icon: FaCss3Alt },
        { name: "Framer Motion", icon: FaReact },
        { name: "TypeScript", icon: SiTypescript },
      ],
    },
    backend: {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: FaNodeJs },
        { name: "Express", icon: SiExpress },
        { name: "MongoDB", icon: SiMongodb },
        { name: "API REST", icon: FaNodeJs },
      ],
    },
    tools: {
      title: "Outils & Pratiques",
      skills: [
        { name: "Git", icon: FaGitAlt },
        { name: "GitHub", icon: FaGithub },
        { name: "Vite", icon: SiVite },
        { name: "Webpack", icon: SiWebpack },
        { name: "Recharts", icon: SiRedhat },
        { name: "n8n", icon: SiN8N },
      ],
    },
  };

  return (
    <section
      id="skills"
      ref={ref}
      className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
            Stack & Technologies<span className="text-gray-600">.</span>
          </h2>
          <div className="w-24 h-2 bg-white"></div>
        </motion.div>

        {/* Categories */}
        <div className="flex gap-4 mb-12 flex-wrap">
          {Object.keys(skillCategories).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 font-semibold border-4 transition-all ${
                activeCategory === category
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-white hover:bg-white/10"
              }`}
            >
              {skillCategories[category as keyof typeof skillCategories].title}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {skillCategories[
            activeCategory as keyof typeof skillCategories
          ].skills.map(({ icon: Icon, name }, index) => {
            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-black border-4 border-white p-6 flex flex-col items-center justify-center
                hover:bg-white hover:text-black transition-all duration-300
                hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]"
              >
                <Icon className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110" />
                <span className="font-semibold text-sm tracking-wide">
                  {name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
