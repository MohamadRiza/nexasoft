import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCheckCircle,
  FaArrowRight,
  FaExternalLinkAlt,
  FaChevronRight,
  FaChevronDown,
  FaRocket,
  FaShieldAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import SEO from "../Components/SEO";
import {
  SITE_URL,
  AREA_SERVED,
  getOrganizationSchema,
  getBreadcrumbSchema,
  getFaqSchema,
} from "../data/siteConfig";
import { SERVICES_DATA, SERVICE_LIST } from "../data/servicesData";

const ServiceDetail = ({ slug }) => {
  const service = SERVICES_DATA[slug];
  const [openFaq, setOpenFaq] = useState(0);

  if (!service) return null;

  const siblingServices = SERVICE_LIST.filter((s) => s.slug !== slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationSchema(),
      {
        "@type": "Service",
        "@id": `${SITE_URL}${service.path}#service`,
        name: service.serviceName,
        serviceType: service.serviceType,
        description: service.metaDescription,
        url: `${SITE_URL}${service.path}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: AREA_SERVED,
      },
      getFaqSchema(service.path, service.faqs),
      getBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services & Plans", path: "/prices" },
        { name: service.shortName, path: service.path },
      ]),
    ],
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden">
      <SEO
        title={service.metaTitle}
        description={service.metaDescription}
        keywords={service.keywords}
        path={service.path}
        ogTitle={service.metaTitle}
        ogDescription={service.metaDescription}
        structuredData={structuredData}
      />

      {/* Background Grid & Glow */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30, 41, 59, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 41, 59, 0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-16 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-24 right-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-20 space-y-20">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-2 text-xs sm:text-sm text-gray-400">
          <Link to="/" className="hover:text-cyan-400 transition-colors">
            Home
          </Link>
          <FaChevronRight className="w-2.5 h-2.5 text-gray-600" />
          <Link to="/prices" className="hover:text-cyan-400 transition-colors">
            Services &amp; Plans
          </Link>
          <FaChevronRight className="w-2.5 h-2.5 text-gray-600" />
          <span className="text-cyan-400 font-semibold">{service.shortName}</span>
        </nav>

        {/* Hero Section */}
        <header className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            {service.badge}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-transparent bg-clip-text">
              {service.h1Start}
            </span>{" "}
            <span className="text-white block sm:inline">{service.h1Accent}</span>
          </h1>

          <p className="text-base sm:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            {service.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-bold text-black rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105"
            >
              <FaRocket className="w-4 h-4" />
              Request a Free Quote
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-semibold text-cyan-300 border border-cyan-500/40 rounded-full hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300"
            >
              View Delivered Work
              <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Highlights Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8">
            {service.highlights.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm"
              >
                <div className="text-xl sm:text-2xl font-black text-cyan-400">
                  {item.value}
                </div>
                <div className="text-xs text-gray-300 mt-1 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Capabilities Grid */}
        <section className="space-y-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              What You Get with{" "}
              <span className="text-cyan-400">NexaSoft {service.shortName}</span>
            </h2>
            <p className="mt-3 text-gray-400 text-base sm:text-lg">
              Practical engineering built around your business requirements, timeline, and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feat, idx) => (
              <div
                key={idx}
                className="p-7 rounded-3xl bg-slate-900/50 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400">
                  <FaCheckCircle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{feat.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack + Regional Reach */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800/80 space-y-5">
            <h2 className="text-2xl font-bold text-white">
              Modern <span className="text-cyan-400">Technology Stack</span>
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              We use battle-tested, fast, and maintainable frameworks so your software remains secure, quick to load, and easy to scale.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {service.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-950/80 text-cyan-300 border border-cyan-500/25"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800/80 space-y-5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
              <FaMapMarkerAlt className="text-cyan-400 w-5 h-5" />
              <span>
                Serving <span className="text-cyan-400">Sri Lanka &amp; Worldwide</span>
              </span>
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Based in <strong>Narammala, Kurunegala (Sri Lanka)</strong>, NexaSoft supports local businesses across{" "}
              <strong>Colombo, Kurunegala, Kandy, Galle, Negombo, and Gampaha</strong> alongside remote offshore clients in the{" "}
              <strong>United Kingdom (London, Manchester)</strong>, <strong>UAE (Dubai, Abu Dhabi)</strong>,{" "}
              <strong>Australia</strong>, and <strong>New Zealand</strong>.
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs text-cyan-300 font-semibold">
              <FaShieldAlt className="w-4 h-4 text-cyan-400 flex-shrink-0" />
              <span>6 Months Complimentary Support · Lifetime Bug Fixes · Full Code Ownership</span>
            </div>
          </div>
        </section>

        {/* Delivered Proof */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white">
              Real <span className="text-cyan-400">Client Proof</span>
            </h2>
            <p className="mt-2 text-gray-400 text-sm sm:text-base">
              Selected projects delivered by NexaSoft in this domain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.relatedProjects.map((proj, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/80 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                    {proj.client}
                  </span>
                  <h3 className="text-lg font-bold text-white">{proj.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{proj.desc}</p>
                </div>
                {proj.url ? (
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300"
                  >
                    Visit Live Project
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </a>
                ) : (
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400 hover:text-cyan-300"
                  >
                    View in Portfolio
                    <FaArrowRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Service FAQs (Always in DOM for Googlebot) */}
        <section className="max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white">
              {service.shortName} <span className="text-cyan-400">FAQs</span>
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-slate-800/90 rounded-2xl bg-slate-900/40 overflow-hidden hover:border-cyan-500/40 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 text-white hover:text-cyan-300 cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold">{faq.q}</span>
                    <FaChevronDown
                      className={`w-4 h-4 text-cyan-400 flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`px-6 pb-6 pt-1 text-gray-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/50 ${
                      isOpen ? "block" : "hidden"
                    }`}
                  >
                    <p>{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Internal Linking to Sibling Services */}
        <section className="border-t border-slate-800/80 pt-14 space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white">
              Explore Other <span className="text-cyan-400">NexaSoft Services</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siblingServices.map((sib) => (
              <Link
                key={sib.slug}
                to={sib.path}
                className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/50 transition-all duration-300 group flex flex-col justify-between gap-3"
              >
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {sib.serviceName}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    {sib.metaDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-bold text-cyan-400">
                  Learn more <FaArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="text-center bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border border-cyan-700/40 rounded-3xl p-10 sm:p-12 space-y-5">
          <h2 className="text-3xl font-bold text-white">
            Ready to Start Your <span className="text-cyan-400">{service.shortName}</span> Project?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
            Book a free consultation directly with our founder. We will review your goals, suggest the cleanest architecture, and send a clear fixed-scope proposal.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-bold text-black rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-300 hover:to-cyan-400 transition-all shadow-lg"
            >
              Get Your Free Consultation
            </Link>
            <Link
              to="/prices"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-base font-semibold text-cyan-300 border border-cyan-500/40 rounded-full hover:bg-cyan-500/10 transition-all"
            >
              View All Packages
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ServiceDetail;
