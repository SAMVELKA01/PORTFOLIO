import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, CheckCircle, Calendar, ExternalLink } from "lucide-react";

const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // ✅ Certifications réelles (sélection de 4)
  const certifications = [
    {
      title: "Développement Frontend – React & Tailwind CSS",
      issuer: "Attestation de formation",
      date: "2025",
      skills: ["React", "Tailwind CSS", "Responsive Design"],
      description:
        "Création d’interfaces web modernes, responsives et performantes.",
      link: "/certifications/react-tailwind.pdf",
    },
    {
      title: "Flutter & Dart",
      issuer: "Coursera",
      date: "2026",
      skills: ["Flutter", "Dart", "Mobile UI"],
      description:
        "Bases solides du développement d’applications mobiles multiplateformes.",
      link: "/certifications/flutter-dart.pdf",
    },
    {
      title: "Bug Hunter & Cybersécurité",
      issuer: "ILIMI Group – Moussouris",
      date: "2026",
      skills: ["Cybersécurité", "Vulnérabilités", "Bug Bounty"],
      description:
        "Introduction aux failles de sécurité et aux pratiques du bug hunting.",
      link: "/certifications/bug-hunter.pdf",
    },
    {
      title: "Data Literacy",
      issuer: "Coursera",
      date: "2025",
      skills: ["Data", "Analyse", "Culture numérique"],
      description:
        "Compréhension et interprétation des données dans un contexte numérique.",
      link: "/certifications/data-literacy.pdf",
    },
  ];

  const achievements = [
    "Plus de 6 projets web complets réalisés",
    "Applications avec dashboards interactifs",
    "Sites web responsives pour institutions et clients",
    "Utilisation de bases de données et APIs REST",
    "Formation continue et autodidaxie",
  ];

  return (
    <section
      id="certifications"
      className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black mb-6">
            Certifications & Réalisations
            <span className="text-gray-400">.</span>
          </h2>
          <div className="w-24 h-2 bg-black"></div>
        </motion.div>

       {/* Certifications supplémentaires */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={isInView ? { opacity: 1, y: 0 } : {}}
  transition={{ duration: 0.6, delay: 0.4 }}
  className="w-full max-w-7xl mb-20"
>
  <div className="bg-black text-white border-4 border-black p-10 max-w-5xl">
    {/* Icône */}
    <div className="p-3 bg-white text-black inline-flex mb-6">
      <Award size={28} />
    </div>

    <h3 className="text-3xl sm:text-4xl font-bold text-white mb-4">
      +10 Certifications Internationales
    </h3>

    <div className="w-16 h-1 bg-white mb-5"></div>

    <p className="text-lg text-gray-300">
      Développement web · Cybersécurité · Technologies numériques
    </p>
  </div>
</motion.div>


        {/* Grille */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white border-4 border-black p-8 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-black text-white group-hover:bg-gray-800 transition-colors">
                  <Award size={28} />
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-black transition"
                    aria-label="Voir la certification"
                  >
                    <ExternalLink size={18} />
                  </a>

                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <Calendar size={16} />
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
              <p className="text-gray-600 text-sm mb-4 font-semibold">
                {cert.issuer}
              </p>
              <p className="text-gray-700 mb-4">{cert.description}</p>

              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-gray-100 border-2 border-black text-xs font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Réalisations */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-black text-white border-4 border-black p-8"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <CheckCircle size={28} />
              Réalisations
            </h3>

            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 bg-white flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-black"></div>
                  </div>
                  <p className="text-gray-200">{achievement}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1.3 }}
              className="mt-8 pt-8 border-t-2 border-white"
            >
              <p className="text-gray-300 text-sm">
                En constante évolution, je continue d’apprendre et de renforcer
                mes compétences techniques.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
