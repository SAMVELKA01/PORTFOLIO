import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const Portrait = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="portrait"
      ref={ref}
      className="min-h-screen bg-white py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black mb-6">
            Portrait<span className="text-gray-400">.</span>
          </h2>
          <div className="w-24 h-2 bg-black"></div>
        </motion.div>

        {/* Contenu */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Photo – plein cadre brutaliste */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="border-4 border-black aspect-[4/4] w-full overflow-hidden bg-black">
              <img
                src="/project/SAMY1.jpeg"
                alt="Portrait"
                className="w-full h-full object-cover "
              />
            </div>

            {/* Label */}
            <div className="absolute -bottom-6 -right-6 bg-black text-white px-4 py-2 text-sm font-bold">
              Développeur Web
            </div>
          </motion.div>

          {/* Texte */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-xl font-semibold text-black leading-relaxed">
              Je conçois des interfaces web modernes où le design n’est jamais
              décoratif, mais fonctionnel, expressif et intentionnel.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Développeur web passionné, je m’intéresse autant à la qualité du
              code qu’à l’expérience utilisateur. J’aime construire des produits
              clairs, performants et élégants, en mettant l’accent sur les
              détails, les micro-interactions et la cohérence visuelle.
            </p>

            <p className="text-gray-700 leading-relaxed">
              Mon approche mélange rigueur technique et sensibilité créative :
              chaque projet est pensé comme un système vivant, capable d’évoluer
              et de raconter une histoire.
            </p>

            {/* Mots-clés */}
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                "UI / UX",
                "Front-End",
                "Soft Brutalism",
                "Animations",
                "Produits Web",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 border-2 border-black text-sm font-bold hover:bg-black hover:text-white transition-colors cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Portrait;
