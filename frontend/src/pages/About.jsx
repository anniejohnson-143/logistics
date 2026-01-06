import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useEffect } from "react";
import AOS from "aos";

const About = () => {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <SEO page="about" />

      <section className="pt-28 px-6 bg-white min-h-screen">
        <div className="max-w-6xl mx-auto">
          <h2
            data-aos="fade-right"
            className="text-3xl md:text-4xl font-bold text-green-700"
          >
            {t("about.title")}
          </h2>

          <p
            data-aos="fade-up"
            className="mt-6 text-gray-600 leading-relaxed"
          >
            {t("about.description")}
          </p>
        </div>
      </section>
    </>
  );
};

export default About;
