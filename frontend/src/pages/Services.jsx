import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useEffect } from "react";
import AOS from "aos";
import { FaPlane, FaShip, FaTruck } from "react-icons/fa";

const Services = () => {
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const serviceList = [
    {
      key: "air",
      icon: <FaPlane className="text-green-700 text-4xl" />,
    },
    {
      key: "sea",
      icon: <FaShip className="text-green-700 text-4xl" />,
    },
    {
      key: "road",
      icon: <FaTruck className="text-green-700 text-4xl" />,
    },
  ];

  return (
    <>
      <SEO page="services" />

      <section className="pt-28 px-6 bg-white min-h-screen">
        <div className="max-w-6xl mx-auto">
          <h2
            data-aos="fade-up"
            className="text-3xl md:text-4xl font-bold text-green-700 text-center"
          >
            {t("servicesTitle")}
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {serviceList.map((service, index) => (
              <div
                key={service.key}
                data-aos="zoom-in"
                data-aos-delay={index * 200}
                className="p-6 border rounded-lg shadow-sm hover:shadow-md transition hover:scale-105"
              >
                <div className="mb-4 flex justify-center">{service.icon}</div>
                <h3 className="text-xl font-semibold text-green-600 text-center">
                  {t(`services.${service.key}.title`)}
                </h3>
                <p className="mt-3 text-gray-600 text-center">
                  {t(`services.${service.key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
