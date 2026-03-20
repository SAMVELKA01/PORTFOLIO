import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, ArrowUp } from 'lucide-react';
import { FaWhatsapp,  } from 'react-icons/fa';


const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactInfo = [
    {
      icon: <Mail size={24} />,
      label: 'Email',
      value: 'Samikakou65@gmail.com',
      href: 'mailto:Samikakou65@gmail.com',
    },
    {
      icon: <FaWhatsapp size={24} />,
      label: 'Téléphone',
      value: '+225 07 97 56 19 25',
      href: 'https://wa.me/2250797561925',
    },
    {
      icon: <Phone size={24} />,
      label: 'Téléphone',
      value: '+225 01 40 66 50 52',
      href: 'tel:+2250140665052',
    },
    {
      icon: <MapPin size={24} />,
      label: 'Localisation',
      value: 'Côte d\'Ivoire',
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: <Github size={28} />,
      label: 'GitHub',
      href: 'https://github.com/SAMVELKA01',
    },
    {
      icon: <Linkedin size={28} />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/samuel-desire-kakou-21a5b9330/',
    },
  ];

  return (
    <footer id="footer" className="bg-black text-white py-20 px-4 sm:px-6 lg:px-8 relative" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Travaillons ensemble<span className="text-gray-600">.</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Vous avez un projet en tête ? Une idée à concrétiser ?
              Je serais ravi d'en discuter avec vous et de vous accompagner
              dans la réalisation de vos objectifs.
            </p>

            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label + item.value}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="p-3 bg-white text-black group-hover:bg-gray-200 transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white hover:text-gray-300 transition-colors font-semibold"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-white font-semibold">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="bg-white text-black p-8 border-4 border-white">
              <h3 className="text-2xl font-bold mb-4">Envoyez-moi un message</h3>
              <p className="text-gray-700 mb-6">
                N'hésitez pas à me contacter par email ou par téléphone.
                Je réponds généralement sous 24 heures.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:Samikakou65@gmail.com"
                  className="block w-full px-6 py-4 bg-black text-white text-center font-bold hover:bg-gray-800 transition-colors"
                >
                  Envoyer un email
                </a>
                <a
                  href="tel:+2250797561925"
                  className="block w-full px-6 py-4 border-4 border-black text-center font-bold hover:bg-black hover:text-white transition-colors"
                >
                  Appeler maintenant
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Retrouvez-moi sur</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 bg-white text-black hover:bg-gray-200 transition-colors group flex-1 flex items-center justify-center"
                    aria-label={social.label}
                  >
                    <span className="group-hover:scale-110 transition-transform">
                      {social.icon}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="border-4 border-white p-6"
            >
              <p className="text-gray-300 text-sm leading-relaxed">
                <strong className="text-white">Disponibilité :</strong> Je suis actuellement
                disponible pour des projets freelance et des collaborations.
                Que ce soit pour un site web, une application ou du conseil,
                je suis à votre écoute.
              </p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-t-2 border-white pt-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Kakou Samuel Désiré. Tous droits réservés.
            </p>

            <button
              onClick={scrollToTop}
              className="p-3 bg-white text-black hover:bg-gray-200 transition-colors group"
              aria-label="Retour en haut"
            >
              <ArrowUp size={24} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
    </footer>
  );
};

export default Footer;
