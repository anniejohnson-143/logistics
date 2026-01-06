import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const HeroSection = () => {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="bg-white pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div data-aos="fade-right">
          <h1 className="text-4xl md:text-5xl font-bold text-green-700 leading-tight">
            {t("hero.title")}
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            {t("hero.subtitle")}
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/services"
              className="bg-green-700 text-white px-6 py-3 rounded hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-700 transition"
            >
              {t("hero.ctaPrimary")}
            </Link>

            <Link
              to="/tracking"
              className="border border-green-700 text-green-700 px-6 py-3 rounded hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-700 transition"
            >
              {t("hero.ctaSecondary")}
            </Link>
          </div>

          {/* TRUST BADGES */}
          <div className="mt-10 flex gap-6 text-sm text-gray-500">
            <span>✔ ISO 9001</span>
            <span>✔ 120+ Countries</span>
            <span>✔ 24/7 Support</span>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div data-aos="fade-left" className="flex justify-center">
          <img
            src="/hero-logistics.svg"
            alt="Logistics Illustration"
            className="max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
