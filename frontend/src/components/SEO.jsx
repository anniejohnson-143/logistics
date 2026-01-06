import { Helmet } from "react-helmet-async";
import { useLanguage } from "../context/LanguageContext";
import { useLocation } from "react-router-dom";

const SEO = ({ page }) => {
  const { lang, t } = useLanguage();
  const location = useLocation();

  const baseUrl = "https://tocomologistics.com"; // replace with your live domain
  const currentUrl = `${baseUrl}${location.pathname}`;

  const seoData = {
    home: { title: t.seo.homeTitle, desc: t.seo.homeDesc },
    about: { title: t.seo.aboutTitle, desc: t.seo.aboutDesc },
    services: { title: t.seo.servicesTitle, desc: t.seo.servicesDesc },
    tracking: { title: t.seo.trackingTitle, desc: t.seo.trackingDesc },
    contact: { title: t.seo.contactTitle, desc: t.seo.contactDesc },
  };

  const meta = seoData[page] || seoData.home;

  return (
    <Helmet>
      <html lang={lang} />
      <title>{meta.title}</title>
      <meta name="description" content={meta.desc} />

      {/* OpenGraph */}
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={currentUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.desc} />
    </Helmet>
  );
};

export default SEO;
