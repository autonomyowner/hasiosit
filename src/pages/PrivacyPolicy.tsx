import { motion } from "framer-motion";
import { useLanguage } from "../lib/LanguageContext";

export function PrivacyPolicy() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-16 bg-sand-100">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-display font-bold text-gray-900 mb-4">
              {t.privacyPolicy}
            </h1>
            <p className="text-gray-600">Last Updated: January 12, 2026</p>
          </div>

          {/* Content */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-8">
            <section>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                1. Information We Collect
              </h2>

              <h3 className="text-xl font-heading font-semibold text-gray-800 mt-6 mb-3">
                1.1 Account Information
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                When you create an account, we collect:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Email address</li>
                <li>Full name (optional)</li>
                <li>Account type (user, business, or provider)</li>
                <li>Authentication data from Google or Apple Sign-In (if used)</li>
              </ul>

              <h3 className="text-xl font-heading font-semibold text-gray-800 mt-6 mb-3">
                1.2 User-Generated Content
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                We collect content you create within the app:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Moments (photos and notes you save)</li>
                <li>Day plans and itineraries</li>
                <li>Favorites and saved places</li>
                <li>Chat messages with our AI assistant</li>
              </ul>

              <h3 className="text-xl font-heading font-semibold text-gray-800 mt-6 mb-3">
                1.3 Voice Data
              </h3>
              <div className="bg-gold-50 border-l-4 border-gold-500 p-4 rounded-r-lg my-4">
                <p className="text-gray-800 font-medium">
                  <strong>Important:</strong> When you use the Voice Assistant feature, your voice recordings are sent to third-party services for processing. This includes Groq for speech-to-text transcription and ElevenLabs for text-to-speech responses. By using the Voice Assistant, you consent to this data processing.
                </p>
              </div>

              <h3 className="text-xl font-heading font-semibold text-gray-800 mt-6 mb-3">
                1.4 Device Information
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may collect:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Device type and operating system</li>
                <li>App version</li>
                <li>Language preferences</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                2. Third-Party Services
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use the following third-party services that may process your data:
              </p>

              <div className="space-y-4">
                <div className="bg-sand-50 rounded-lg p-6">
                  <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">
                    Clerk (Authentication)
                  </h3>
                  <p className="text-gray-600 mb-2">
                    We use Clerk for user authentication. Your account information (email, name, authentication credentials) is securely managed by Clerk's authentication platform.
                  </p>
                  <a
                    href="https://clerk.com/legal/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    View Clerk Privacy Policy →
                  </a>
                </div>

                <div className="bg-sand-50 rounded-lg p-6">
                  <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">
                    Convex (Database)
                  </h3>
                  <p className="text-gray-600 mb-2">
                    We use Convex for database storage and real-time data synchronization. Your account information, moments, plans, favorites, and app-generated content are stored securely on Convex's cloud infrastructure.
                  </p>
                  <a
                    href="https://www.convex.dev/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    View Convex Privacy Policy →
                  </a>
                </div>

                <div className="bg-sand-50 rounded-lg p-6">
                  <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">
                    Groq (AI Processing)
                  </h3>
                  <p className="text-gray-600 mb-2">
                    When you use the Voice Assistant, your voice recordings are sent to Groq's Whisper API for speech-to-text transcription. Your text conversations are processed by Groq's LLaMA model to generate AI responses.
                  </p>
                  <a
                    href="https://groq.com/privacy-policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    View Groq Privacy Policy →
                  </a>
                </div>

                <div className="bg-sand-50 rounded-lg p-6">
                  <h3 className="text-xl font-heading font-semibold text-gray-800 mb-2">
                    ElevenLabs (Text-to-Speech)
                  </h3>
                  <p className="text-gray-600 mb-2">
                    AI-generated responses are sent to ElevenLabs to convert text to natural speech for the Voice Assistant feature.
                  </p>
                  <a
                    href="https://elevenlabs.io/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    View ElevenLabs Privacy Policy →
                  </a>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                3. How We Use Your Information
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use your information to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Provide and maintain the Hasio app</li>
                <li>Process your authentication and manage your account</li>
                <li>Store and display your moments, plans, and favorites</li>
                <li>Provide AI-powered travel assistance</li>
                <li>Enable the Voice Assistant feature</li>
                <li>Improve our services and user experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                4. Data Retention and Deletion
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We retain your personal data for as long as your account is active or as needed to provide you services. You can delete your account at any time through the app settings, which will permanently remove:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Your profile information</li>
                <li>All moments and photos you've uploaded</li>
                <li>Your day plans and saved items</li>
                <li>Your favorites list</li>
                <li>All chat history with the AI assistant</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                5. Data Security
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We implement appropriate technical and organizational measures to protect your personal data, including:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Encrypted data transmission (HTTPS/TLS)</li>
                <li>Secure authentication through Clerk</li>
                <li>Row-level security policies on our Convex database</li>
                <li>Industry-standard encryption for data at rest</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-500">
                6. Contact Us
              </h2>
              <div className="bg-primary-50 rounded-lg p-6">
                <p className="text-gray-600 mb-4">
                  If you have questions about this Privacy Policy or wish to exercise your data rights, please contact us:
                </p>
                <p className="text-gray-800">
                  <strong>Email:</strong>{" "}
                  <a href="mailto:privacy@hasio.xyz" className="text-primary-600 hover:text-primary-700 font-medium">
                    privacy@hasio.xyz
                  </a>
                </p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
