import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <nav className="bg-white shadow fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-green-700">Tocomo Logistics</h1>

        {/* Desktop menu */}
        <ul className="hidden md:flex gap-6 font-medium items-center">
          <li><Link to="/" className="hover:text-green-800 transition">{t.nav.home}</Link></li>
          <li><Link to="/about" className="hover:text-green-800 transition">{t.nav.about}</Link></li>
          <li><Link to="/services" className="hover:text-green-800 transition">{t.nav.services}</Link></li>
          <li><Link to="/tracking" className="hover:text-green-800 transition">{t.nav.tracking}</Link></li>
          <li><Link to="/contact" className="hover:text-green-800 transition">{t.nav.contact}</Link></li>
          <li><LanguageSwitcher /></li>
        </ul>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <button className="text-2xl" onClick={() => setOpen(!open)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden flex flex-col gap-4 bg-white py-4 px-6 shadow-md">
          <li><Link to="/" className="hover:text-green-800 transition">{t.nav.home}</Link></li>
          <li><Link to="/about" className="hover:text-green-800 transition">{t.nav.about}</Link></li>
          <li><Link to="/services" className="hover:text-green-800 transition">{t.nav.services}</Link></li>
          <li><Link to="/tracking" className="hover:text-green-800 transition">{t.nav.tracking}</Link></li>
          <li><Link to="/contact" className="hover:text-green-800 transition">{t.nav.contact}</Link></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
