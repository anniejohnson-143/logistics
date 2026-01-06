import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useEffect } from "react";
import AOS from "aos";
import { FaUser, FaEnvelope, FaComment } from "react-icons/fa";

const Contact = () => {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <SEO page="contact" />

      <section className="pt-28 px-6 bg-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          <h2
            data-aos="fade-up"
            className="text-3xl md:text-4xl font-bold text-green-700 text-center"
          >
            {t("contactTitle")}
          </h2>

          <form
            data-aos="fade-up"
            className="mt-8 grid gap-4"
          >
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={t("contact.name")}
                className="border px-10 py-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                placeholder={t("contact.email")}
                className="border px-10 py-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <div className="relative">
              <FaComment className="absolute left-3 top-2 text-gray-400" />
              <textarea
                rows="4"
                placeholder={t("contact.message")}
                className="border px-10 py-3 rounded w-full focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </div>

            <button className="bg-green-700 text-white py-3 rounded hover:bg-green-800 transition">
              {t("sendBtn")}
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
