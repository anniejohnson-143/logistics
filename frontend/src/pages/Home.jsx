import SEO from "../components/SEO";
import HeroSection from "../components/HeroSection";
import { useLanguage } from "../context/LanguageContext";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <SEO page="home" />

      <section className="pt-28 px-6 bg-white min-h-screen">
        <div className="max-w-6xl mx-auto text-center">
          <h1
            data-aos="fade-up"
            className="text-4xl md:text-5xl font-bold text-green-700"
          >
            {t("home.title")}
          </h1>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-6 text-gray-600 text-lg"
          >
            {t("home.subtitle")}
          </p>
        </div>
      </section>
    </>
  );
};

export default Home;
