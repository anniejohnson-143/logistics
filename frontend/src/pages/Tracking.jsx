import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { useEffect, useState } from "react";
import AOS from "aos";
import { FaSearch } from "react-icons/fa";

const Tracking = () => {
  const { t } = useLanguage();
  const [trackingId, setTrackingId] = useState("");

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleTrack = () => {
    if (!trackingId) return;
    window.open(`https://example-tracking.com/${trackingId}`, "_blank");
  };

  return (
    <>
      <SEO page="tracking" />

      <section className="pt-28 px-6 bg-white min-h-screen">
        <div className="max-w-xl mx-auto text-center">
          <h2
            data-aos="fade-down"
            className="text-3xl md:text-4xl font-bold text-green-700"
          >
            {t("trackingTitle")}
          </h2>

          <p data-aos="fade-up" className="mt-4 text-gray-600">
            {t("trackingDesc")}
          </p>

          <div
            data-aos="fade-up"
            className="mt-6 flex rounded overflow-hidden border border-green-700"
          >
            <input
              type="text"
              placeholder={t("tracking.placeholder") || "Enter Tracking ID"}
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="flex-grow px-4 py-3 focus:outline-none"
            />
            <button
              onClick={handleTrack}
              className="bg-green-700 text-white px-6 flex items-center gap-2 hover:bg-green-800 transition"
            >
              <FaSearch /> {t("trackBtn")}
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Tracking;
