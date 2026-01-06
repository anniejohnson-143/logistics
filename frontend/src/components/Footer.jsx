import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-green-700 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h3 className="font-bold text-lg">Tocomo Logistics</h3>
          <p className="text-sm mt-2">
            Reliable global logistics and supply chain solutions.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg">{t.nav.quickLinks || "Quick Links"}</h3>
          <ul className="text-sm mt-2 space-y-1">
            <li><Link to="/" className="hover:underline">{t.nav.home}</Link></li>
            <li><Link to="/services" className="hover:underline">{t.nav.services}</Link></li>
            <li><Link to="/tracking" className="hover:underline">{t.nav.tracking}</Link></li>
            <li><Link to="/contact" className="hover:underline">{t.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg">{t.nav.contact || "Contact"}</h3>
          <p className="text-sm mt-2">
            info@tocomologistics.com<br />
            +49 000 000 000
          </p>
        </div>
      </div>

      <div className="text-center text-sm py-4 bg-green-800">
        © {new Date().getFullYear()} Tocomo Logistics
      </div>
    </footer>
  );
};

export default Footer;
