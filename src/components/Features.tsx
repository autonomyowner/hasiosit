import { motion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";

const features = [
  {
    icon: "🎙️",
    titleKey: "aiAssistant",
    descKey: "aiAssistantDesc",
    gradient: "from-primary-500 to-primary-600",
  },
  {
    icon: "📚",
    titleKey: "localKnowledge",
    descKey: "localKnowledgeDesc",
    gradient: "from-gold-500 to-gold-600",
  },
  {
    icon: "📸",
    titleKey: "photoGallery",
    descKey: "photoGalleryDesc",
    gradient: "from-terracotta-500 to-terracotta-600",
  },
  {
    icon: "📅",
    titleKey: "eventCalendar",
    descKey: "eventCalendarDesc",
    gradient: "from-primary-600 to-terracotta-500",
  },
];

export function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="relative py-24 lg:py-32 bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-geometric-pattern opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-primary-50 rounded-full mb-4">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide">
              {t.features}
            </span>
          </div>
          <h2 className="section-title">{t.featuresTitle}</h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            {t.featuresSubtitle}
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.titleKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full bg-gradient-to-br from-white to-sand-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary-200 overflow-hidden">
                {/* Decorative Corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-50 to-transparent rounded-bl-full opacity-50" />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg mb-6 text-4xl`}
                >
                  {feature.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3">
                  {t[feature.titleKey as keyof typeof t]}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {t[feature.descKey as keyof typeof t]}
                </p>

                {/* Hover Effect */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-gold-500 to-terracotta-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative Date Palm Silhouettes */}
        <div className="mt-16 flex justify-center gap-8 opacity-20">
          <div className="text-8xl">🌴</div>
          <div className="text-8xl transform -translate-y-4">🌴</div>
          <div className="text-8xl">🌴</div>
        </div>
      </div>
    </section>
  );
}
