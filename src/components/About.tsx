import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Zap, Users } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const values = [
    {
      icon: <Code2 size={32} />,
      title: 'Code de qualité',
      description: 'Architecture propre, maintenable et scalable',
    },
    {
      icon: <Palette size={32} />,
      title: 'Design moderne',
      description: 'Interfaces élégantes et expériences utilisateur fluides',
    },
    {
      icon: <Zap size={32} />,
      title: 'Performance',
      description: 'Optimisation constante pour des applications rapides',
    },
    {
      icon: <Users size={32} />,
      title: 'Collaboration',
      description: 'Travail d\'équipe et communication efficace',
    },
  ];

  return (
    <section id="about" className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black mb-6">
            À propos<span className="text-gray-400">.</span>
          </h2>
          <div className="w-24 h-2 bg-black"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-white p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="text-2xl font-bold mb-4">Qui suis-je ?</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Je suis un <strong>développeur web fullstack</strong> basé en Côte d'Ivoire,
                passionné par la création d'applications web modernes et performantes.
                Mon approche combine expertise technique et sensibilité design pour
                créer des solutions qui font la différence.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Spécialisé en <strong>React</strong> et <strong>Node.js</strong>, je maîtrise
                l'ensemble du cycle de développement, de la conception à la mise en production.
                Je suis constamment en veille technologique pour offrir les meilleures solutions
                à mes clients et projets.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Au-delà du code, je m'intéresse au <strong>prompt engineering</strong> et à la
                conception d'agents IA avec des outils comme n8n, explorant ainsi les frontières
                de l'automatisation intelligente.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-black text-white p-8 border-4 border-black"
            >
              <h3 className="text-xl font-bold mb-4">Mon parcours</h3>

<div className="space-y-4">

  {/* Expérience pratique */}
  <div className="border-l-4 border-white pl-4">
    <p className="text-sm text-gray-400">Novembre 2025 – Présent</p>
    <p className="font-semibold">Développeur FULLSTACK</p>
    <p className="text-sm text-gray-300">
      Réalisation de projets web personnels et clients : interfaces responsives,
      composants interactifs, intégration moderne avec React et Tailwind CSS.
    </p>
  </div>

  {/* Projets clients */}
  <div className="border-l-4 border-gray-600 pl-4">
    <p className="text-sm text-gray-400">2024 – 2025</p>
    <p className="font-semibold">Projets Web & Clients</p>
    <p className="text-sm text-gray-300">
      BudGest (application de gestion de budget), Culturaci (site culturel),
      RDM (site d’école), Blog ICOC Ados.
    </p>
  </div>

  {/* Formation technique */}
  <div className="border-l-4 border-gray-600 pl-4">
    <p className="text-sm text-gray-400">2025 – 2026</p>
    <p className="font-semibold">Formation Développement Web & Cybersécurité</p>
    <p className="text-sm text-gray-300">
      Fullstack Developer (GOMYCODE), Certificat Cybersécurité & Bug Hunter
      (ILIMI Group).
    </p>
  </div>

  {/* Université */}
  <div className="border-l-4 border-gray-600 pl-4">
    <p className="text-sm text-gray-400">En cours</p>
    <p className="font-semibold">Licence 2 – Réseaux & Sécurité Informatique</p>
    <p className="text-sm text-gray-300">
      Université Virtuelle de Côte d’Ivoire (UVCI).
    </p>
  </div>

</div>

            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold mb-8">Mes valeurs</h3>
            <div className="grid gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="bg-white p-6 border-4 border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-black text-white group-hover:bg-gray-800 transition-colors">
                      {value.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold mb-2">{value.title}</h4>
                      <p className="text-gray-600">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
