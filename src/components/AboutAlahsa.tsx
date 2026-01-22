import { motion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";

const highlights = [
  {
    titleKey: "unescoHeritage",
    descKey: "unescoHeritageDesc",
    icon: "🏛️",
    color: "primary",
  },
  {
    titleKey: "datePalms",
    descKey: "datePalmsDesc",
    icon: "🌴",
    color: "gold",
  },
  {
    titleKey: "attractions",
    descKey: "attractionsDesc",
    icon: "🕌",
    color: "terracotta",
  },
];

export function AboutAlahsa() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-br from-sand-100 to-sand-200">
      {/* Sand Texture */}
      <div className="absolute inset-0 bg-sand-texture" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-white rounded-full mb-4 shadow-md">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide">
              {t.aboutAlahsa}
            </span>
          </div>
          <h2 className="section-title">{t.aboutTitle}</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            {t.aboutSubtitle}
          </p>
        </motion.div>

        {/* Highlights */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.titleKey}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 h-full overflow-hidden">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br from-${highlight.color}-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-7xl mb-4 inline-block"
                >
                  {highlight.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3 relative z-10">
                  {t[highlight.titleKey as keyof typeof t]}
                </h3>
                <p className="text-gray-600 leading-relaxed relative z-10">
                  {t[highlight.descKey as keyof typeof t]}
                </p>

                {/* Decorative Element */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-primary-100 to-transparent rounded-tl-full" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Image Gallery Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { title: "Jabal Al-Qara", emoji: "⛰️", color: "from-primary-400 to-primary-600" },
            { title: "Qaisariya Souk", emoji: "🏪", color: "from-gold-400 to-gold-600" },
            { title: "Ibrahim Palace", emoji: "🏰", color: "from-terracotta-400 to-terracotta-600" },
            { title: "Yellow Lake", emoji: "🌅", color: "from-primary-500 to-gold-500" },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`relative aspect-square rounded-2xl bg-gradient-to-br ${item.color} overflow-hidden shadow-lg cursor-pointer group`}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                <div className="text-5xl mb-2 group-hover:scale-125 transition-transform duration-300">
                  {item.emoji}
                </div>
                <div className="text-sm font-semibold text-center opacity-90">
                  {item.title}
                </div>
              </div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
