import { motion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";

export function About() {
  const { t, isRTL } = useLanguage();

  const timeline = [
    { year: "4000 BCE", event: "First settlements in Al-Ahsa Oasis", icon: "🏺" },
    { year: "899 CE", event: "Capital of the Qarmatian state", icon: "👑" },
    { year: "1913", event: "Unified with modern Saudi Arabia", icon: "🇸🇦" },
    { year: "2018", event: "UNESCO World Heritage recognition", icon: "🏛️" },
  ];

  const attractions = [
    {
      name: "Jabal Al-Qara",
      nameAr: "جبل القارة",
      description: "Famous mountain with natural caves that stay cool year-round",
      icon: "⛰️",
    },
    {
      name: "Ibrahim Palace",
      nameAr: "قصر إبراهيم",
      description: "Historic Ottoman fortress built in the 16th century",
      icon: "🏰",
    },
    {
      name: "Al-Qaisariya Souk",
      nameAr: "سوق القيصرية",
      description: "One of the oldest traditional markets, dating back 400 years",
      icon: "🏪",
    },
    {
      name: "Yellow Lake",
      nameAr: "بحيرة الأصفر",
      description: "Largest natural lake in the Arabian Peninsula",
      icon: "🌅",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-sand-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 bg-primary-50 rounded-full mb-6">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide">
              {t.aboutAlahsa}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 mb-6">
            <span className="gradient-text">6,000 Years</span> of History
          </h1>
          <p className="text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Al-Ahsa Oasis is an extraordinary landscape where ancient civilizations thrived through ingenious water management, creating the world's largest natural oasis.
          </p>
        </motion.div>

        {/* UNESCO Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-white to-primary-50 rounded-3xl p-12 mb-20 shadow-xl"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-6xl mb-6">🏛️</div>
              <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">
                UNESCO World Heritage Site
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Recognized in 2018, Al-Ahsa represents an exceptional example of human interaction with the environment. The oasis has been continuously inhabited for millennia, showcasing remarkable sustainable practices.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-primary-500 text-white rounded-full text-sm font-semibold">
                  2.5M+ Date Palms
                </span>
                <span className="px-4 py-2 bg-gold-500 text-white rounded-full text-sm font-semibold">
                  30+ Springs
                </span>
                <span className="px-4 py-2 bg-terracotta-500 text-white rounded-full text-sm font-semibold">
                  Continuous Settlement
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-400 to-terracotta-400 rounded-3xl flex items-center justify-center text-9xl shadow-2xl">
                🌴
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-heading font-bold text-gray-900 mb-12 text-center">
            Historical Timeline
          </h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-primary-200" />

            {/* Timeline Items */}
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg inline-block">
                      <div className="text-primary-600 font-bold text-2xl mb-2">
                        {item.year}
                      </div>
                      <div className="text-gray-700 font-medium">{item.event}</div>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-full bg-white border-4 border-primary-500 flex items-center justify-center text-3xl shadow-lg">
                      {item.icon}
                    </div>
                  </div>
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Major Attractions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-4xl font-heading font-bold text-gray-900 mb-12 text-center">
            Major Attractions
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {attractions.map((attraction, index) => (
              <motion.div
                key={attraction.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {attraction.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-2">
                  {isRTL ? attraction.nameAr : attraction.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">{attraction.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-primary-500 via-gold-500 to-terracotta-500 rounded-3xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Explore Al-Ahsa?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Download the Hasio app and start your journey through this ancient oasis with your personal AI guide.
          </p>
          <button className="px-10 py-4 bg-white text-primary-600 rounded-full font-bold text-lg hover:bg-sand-50 transition-all hover:scale-105 shadow-lg">
            {t.downloadApp} ({t.comingSoon})
          </button>
        </motion.div>
      </div>
    </div>
  );
}
