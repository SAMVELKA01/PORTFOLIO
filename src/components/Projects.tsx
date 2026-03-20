import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ChevronRight } from "lucide-react";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: "BudGest",
      category: "Application Web Fullstack",
      description:
        "Application complète de gestion de budget avec dashboards interactifs, graphiques dynamiques, système de notifications en temps réel, collections d'épargne et gestion du profil utilisateur.",
      tech: ["React", "Recharts", "MongoDB", "Express", "Context API"],
      features: [
        "Tableaux de bord interactifs",
        "Graphiques Recharts animés",
        "Notifications temps réel",
        "Export CSV des données",
        "Gestion complète du profil",
        "Collections d'épargne",
      ],
      gradient: "from-blue-500 to-purple-600",
      bgColor: "bg-blue-50",
      image: "/project/Budgest2.png",
    },
    {
      id: 2,
      title: "CULTURACI",
      category: "Plateforme Culturelle",
      description:
        "Plateforme web dédiée à la valorisation et à la promotion de la richesse culturelle ivoirienne dans toute sa diversité, avec un design moderne et immersif.",
      tech: ["React", "Tailwind CSS", "Node.js", "Animations"],
      features: [
        "Design moderne et élégant",
        "Galeries de contenu dynamique",
        "Interface immersive",
        "Responsive design",
        "Navigation fluide",
      ],
      gradient: "from-green-500 to-teal-600",
      bgColor: "bg-green-50",
      image: "/project/Culturaci.png",
    },
    {
      id: 3,
      title: "SOTRA - Mobilité Urbaine",
      category: "Site Web Fictif",
      description:
        "SOTRA est un site web fictif moderne inspiré de la Société des Transports Abidjanais, offrant une expérience immersive pour découvrir les services de transport urbain, les lignes, les tarifs et l'espace client digital MonPass / SOTRA Mobile.",
      tech: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "React Router",
        "Leaflet",
      ],
      features: [
        "Navigation multi-pages fluide",
        "Menu mega et version mobile",
        "Animations et micro-interactions",
        "Carte interactive des lignes",
        "Présentation des services et tarifs",
        "Espace client digital (MonPass / SOTRA Mobile)",
      ],
      gradient: "from-green-500 to-teal-600",
      bgColor: "bg-green-50",
      liveUrl: "#", // ajoute ton lien de demo si disponible
      githubUrl: "#", // ajoute le repo si tu veux le partager
      image: "/project/SOTRA2.png", // ajoute l'image de ton projet
    },
    {
      id: 4,
      title: "BLOG ICOC ADOS",
      category: "Blog Communautaire",
      description:
        "Blog web moderne destiné aux adolescents d'une communauté, avec système de publication, commentaires et partage de contenu.",
      tech: ["HTML", "CSS", "JavaScript", "Node.js"],
      features: [
        "Système de blog complet",
        "Commentaires dynamiques",
        "Interface jeune et moderne",
        "Gestion de contenu",
      ],
      gradient: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50",
      liveUrl: "https://blog-icoc-ados-test.vercel.app/",
      image: "/project/BIA-React2.png",
    },
    {
      id: 5,
      title: "ROYAUMES DES ENFANTS",
      category: "Site Institutionnel",
      description:
        "Site web pour école maternelle et primaire, avec présentation des programmes, galerie photos et informations pour les parents.",
      tech: ["HTML", "CSS", "JavaScript", "Responsive"],
      features: [
        "Design adapté aux enfants",
        "Galerie photo interactive",
        "Informations pédagogiques",
        "Interface parents/école",
      ],
      gradient: "from-yellow-500 to-orange-600",
      bgColor: "bg-yellow-50",
      image: "/project/RDM.png",
    },
     
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-white py-20 px-4 sm:px-6 lg:px-8"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black mb-6">
            Projets<span className="text-gray-400">.</span>
          </h2>
          <div className="w-24 h-2 bg-black"></div>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl">
            Une sélection de mes réalisations récentes, illustrant mon expertise
            en développement web moderne et design créatif.
          </p>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
              className={`relative overflow-hidden border-4 border-black ${
                index % 2 === 0 ? "lg:mr-12" : "lg:ml-12"
              }`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>

              <div className="relative bg-white p-6 lg:p-8">
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  <div className="flex-1 space-y-4">
                    <div>
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                        className="inline-block px-3 py-1 bg-black text-white text-xs font-bold mb-3"
                      >
                        {project.category}
                      </motion.div>
                      <h3 className="text-3xl lg:text-4xl font-bold mb-3">
                        {project.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 border-2 border-black text-sm font-semibold hover:bg-black hover:text-white transition-colors cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={
                        hoveredProject === project.id
                          ? { height: "auto", opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 border-t-2 border-gray-200">
                        <h4 className="font-bold mb-3 flex items-center gap-2">
                          <ChevronRight size={20} />
                          Fonctionnalités clés
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {project.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-start gap-2"
                            >
                              <div className="w-2 h-2 bg-black mt-2 flex-shrink-0"></div>
                              <span className="text-sm text-gray-700">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Aperçu visuel au hover (placeholder) */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={
                      hoveredProject === project.id
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.95 }
                    }
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="hidden lg:block w-[280px] shrink-0"
                  >
                    <div className="relative h-[180px] border-4 border-black bg-gray-100 overflow-hidden">
                      {/* Fond gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br opacity-20`}
                      ></div>

                      {/* Faux contenu visuel */}
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-contain bg-black"
                        />
                      ) : (
                        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                          <span className="text-xs font-bold tracking-widest uppercase text-gray-700">
                            Aperçu du projet
                          </span>
                          <span className="mt-2 text-lg font-bold text-black">
                            {project.title}
                          </span>

                          <div className="mt-4 w-full space-y-2">
                            <div className="h-2 bg-black/20 w-full"></div>
                            <div className="h-2 bg-black/20 w-5/6"></div>
                            <div className="h-2 bg-black/20 w-4/6"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  <div className="flex lg:flex-col gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-black text-white hover:bg-gray-800 transition-colors group"
                      >
                        <ExternalLink
                          size={24}
                          className="group-hover:scale-110 transition-transform"
                        />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 border-2 border-black hover:bg-black hover:text-white transition-colors group"
                      >
                        <Github
                          size={24}
                          className="group-hover:scale-110 transition-transform"
                        />
                      </a>
                    )}
                  </div>
                </div>

                <motion.div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${project.gradient}`}
                  initial={{ width: 0 }}
                  animate={
                    hoveredProject === project.id
                      ? { width: "100%" }
                      : { width: 0 }
                  }
                  transition={{ duration: 0.3 }}
                ></motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 bg-black text-white p-8 lg:p-12 border-4 border-black text-center"
        >
          <h3 className="text-3xl font-bold mb-4">Envie de collaborer ?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Je suis toujours ouvert à de nouveaux projets et collaborations.
            N'hésitez pas à me contacter pour discuter de vos idées.
          </p>
          <a
            href="#footer"
            className="inline-block px-8 py-4 bg-white text-black font-bold hover:bg-gray-200 transition-colors"
          >
            Me contacter
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
