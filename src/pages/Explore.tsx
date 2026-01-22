import { motion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";

export function Explore() {
  const { t } = useLanguage();

  const categories = [
    { title: t.lodging, icon: "🏨", color: "primary", count: "25+" },
    { title: t.food, icon: "🍽️", color: "gold", count: "40+" },
    { title: t.events, icon: "🎉", color: "terracotta", count: "15+" },
    { title: t.destinations, icon: "🕌", color: "primary", count: "30+" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-br from-sand-100 to-sand-200">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 mb-4">
              {t.exploreAlahsa}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse accommodations, dining, events, and attractions in Al-Ahsa
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -8 }}
                className="group cursor-pointer"
              >
                <div className={`bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full overflow-hidden relative`}>
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br from-${category.color}-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.2 }}
                    className="text-6xl mb-4 relative z-10"
                  >
                    {category.icon}
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-2xl font-heading font-bold text-gray-900 mb-2 relative z-10">
                    {category.title}
                  </h3>
                  <p className="text-primary-600 font-semibold relative z-10">
                    {category.count} {t.explore}
                  </p>

                  {/* Arrow */}
                  <div className="absolute bottom-6 right-6 w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    →
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Coming Soon Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-12 text-center text-white shadow-2xl"
          >
            <div className="text-6xl mb-6">🚀</div>
            <h2 className="text-4xl font-display font-bold mb-4">
              Full Explore Experience Coming Soon
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              We're building a comprehensive browsing experience with real-time data from our Convex backend. Download the mobile app to explore Al-Ahsa now!
            </p>
            <button className="px-8 py-4 bg-white text-primary-600 rounded-full font-bold text-lg hover:bg-sand-50 transition-all hover:scale-105">
              Download Mobile App (Coming Soon)
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
