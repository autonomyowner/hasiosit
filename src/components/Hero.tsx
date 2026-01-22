import { motion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";

export function Hero() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-sand-100 via-sand-50 to-primary-50">
      {/* Geometric Pattern Background */}
      <div className="absolute inset-0 bg-geometric-pattern opacity-40" />
      <div className="absolute inset-0 bg-sand-texture" />

      {/* Animated Orbs */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{
          y: [0, -50, 0],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 bg-terracotta-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        animate={{
          y: [0, 50, 0],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-gold-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={isRTL ? "lg:order-2" : ""}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-lg mb-6 border-2 border-primary-200"
            >
              <span className="text-primary-600 font-semibold text-sm">
                🌴 UNESCO World Heritage Site
              </span>
            </motion.div>

            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 mb-6 leading-tight">
              <span className="block">{t.heroTitle.split(" ")[0]}</span>
              <span className="gradient-text">{t.heroTitle.split(" ").slice(1).join(" ")}</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed font-body">
              {t.heroSubtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-lg flex items-center justify-center gap-2 group"
              >
                {t.downloadApp}
                <span className="text-xs px-2 py-1 bg-white/20 rounded-full">
                  {t.comingSoon}
                </span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary text-lg"
                onClick={() => {
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t.learnMore}
              </motion.button>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t-2 border-primary-200"
            >
              <div>
                <div className="text-3xl font-bold text-primary-600">2.5M+</div>
                <div className="text-sm text-gray-600 mt-1">Date Palms</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">6,000</div>
                <div className="text-sm text-gray-600 mt-1">Years History</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">2018</div>
                <div className="text-sm text-gray-600 mt-1">UNESCO Status</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            <div className="relative z-10">
              {/* Phone Frame */}
              <div className="relative mx-auto w-[300px] md:w-[360px] h-[600px] md:h-[720px] bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
                {/* Screen */}
                <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600 rounded-[2.5rem] overflow-hidden relative">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl z-20" />

                  {/* App Preview Content */}
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="text-center text-white">
                      <div className="text-6xl mb-4 animate-float">🌴</div>
                      <div className="font-display text-4xl font-bold mb-2">Hasio</div>
                      <div className="font-body text-lg opacity-90">Al-Ahsa Guide</div>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md rounded-2xl p-4 space-y-2">
                    <div className="h-3 bg-white/30 rounded-full w-3/4" />
                    <div className="h-3 bg-white/20 rounded-full w-1/2" />
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-8 -left-8 bg-white rounded-2xl shadow-xl p-4 w-40"
              >
                <div className="text-2xl mb-2">🗺️</div>
                <div className="text-sm font-semibold text-gray-800">Live Navigation</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-4 w-40"
              >
                <div className="text-2xl mb-2">🤖</div>
                <div className="text-sm font-semibold text-gray-800">AI Assistant</div>
              </motion.div>
            </div>

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-400/30 to-transparent blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
      >
        <span className="text-sm font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-gray-400 flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-gray-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
