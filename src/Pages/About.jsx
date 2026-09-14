import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  FaBullseye,
  FaBolt,
  FaSync,
  FaComments,
  FaRocket,
  FaLinkedin,
  FaGithub,
  FaLaptopCode,
  FaHandshake,
  FaHeart,
  FaShieldAlt,
  FaUsers,
  FaGraduationCap,
  FaMapMarkerAlt,
  FaCheck
} from "react-icons/fa";

const About = () => {
  const [imgError, setImgError] = useState(false);

  const founder = {
    name: "Rawufdeen Mohamad Riza",
    preferredName: "R.M. Riza",
    role: "Founder & Lead Software Engineer",
    titleBadge: "Founder & Lead Engineer",
    image: "/Riza's_Image.jpeg",
    fallbackImage: "/Rizas_Image.jpeg",
    education: "BEng (Hons) in Software Engineering",
    location: "Sri Lanka · Serving Clients Worldwide",
    email: "nexasoft.it@gmail.com",
    personalEmail: "rawufdeenriza@gmail.com",
    linkedin: "https://www.linkedin.com/in/mohamad-riza-rawufdeen-9a6b76254/",
    github: "https://github.com/MohamadRiza",
    quote:
      "At NexaSoft, our top priority is simple: customer first. We don't just write code — we listen to your needs, understand your challenges, and build custom digital solutions that match your expectations and drive real business growth.",
    message:
      "When I established NexaSoft, my vision was to build a software partner that truly puts the client at the heart of everything. We eliminate the frustrating barriers of traditional agencies — like detached account managers, cookie-cutter templates, and unexpected fees. When you work with NexaSoft, you work directly with passionate engineers who genuinely care about delivering software that makes your business thrive.",
    commitments: [
      {
        title: "Solutions Tailored to Your Exact Workflow",
        desc: "We take the time to deeply understand your business operations so the software we build solves your exact pain points and delivers measurable value."
      },
      {
        title: "Direct Access & Transparent Partnership",
        desc: "You collaborate directly with the lead engineer building your product. Weekly sprint demos, open communication, and no technical jargon."
      },
      {
        title: "Obsessed with Your Satisfaction",
        desc: "We iterate and refine until you are 100% satisfied. Every project includes full code ownership, rigorous QA, and 6 months of complimentary support."
      }
    ],
    capabilities: [
      "Custom Web Applications & SaaS Platforms",
      "Mobile App Engineering (iOS & Android)",
      "Point of Sale (POS) & Retail Management Systems",
      "Modern UI/UX Design & Performance Optimization",
      "Cloud Infrastructure, Database Architecture & APIs",
      "Dedicated Maintenance & Long-Term Technical Support"
    ]
  };

  const customerPillars = [
    {
      title: "We Listen Deeply",
      description: "We don't offer generic templates. We invest time upfront to grasp your vision, business goals, and target audience before writing a single line of code.",
      icon: FaComments,
      grad: "cyan-blue-grad"
    },
    {
      title: "Engineered to Your Budget",
      description: "Transparent, milestone-based pricing with zero hidden fees. We help you prioritize high-impact features so you get maximum return on investment.",
      icon: FaBullseye,
      grad: "amber-orange-grad"
    },
    {
      title: "Agile, Collaborative Sprints",
      description: "You're an active partner at every step. We provide regular interactive demos and welcome your feedback to ensure the final product hits every target.",
      icon: FaSync,
      grad: "indigo-purple-grad"
    },
    {
      title: "Guaranteed Satisfaction & Care",
      description: "We don't disappear after deployment. All our work includes 6 months of free warranty, proactive system monitoring, and ongoing support.",
      icon: FaShieldAlt,
      grad: "fuchsia-pink-grad"
    }
  ];

  const values = [
    {
      title: "Customer First, Always",
      description: "Your business success is our ultimate metric. We only consider a project successful when our clients are thrilled with the outcome.",
      icon: FaHeart,
      grad: "fuchsia-pink-grad",
      glow: "from-pink-500/10 to-rose-500/10"
    },
    {
      title: "High Performance & Quality",
      description: "We build clean, fast, and secure software that delivers instant load times, seamless user experiences, and effortless scalability.",
      icon: FaBolt,
      grad: "amber-orange-grad",
      glow: "from-amber-500/10 to-orange-500/10"
    },
    {
      title: "End-to-End Dedication",
      description: "From the initial discovery call through UI/UX design, development, launch, and long-term scaling, we take full responsibility.",
      icon: FaHandshake,
      grad: "cyan-blue-grad",
      glow: "from-cyan-500/10 to-blue-500/10"
    },
    {
      title: "Absolute Transparency",
      description: "Open communication, shared development progress, clear timelines, and complete source code ownership handed over to you.",
      icon: FaShieldAlt,
      grad: "indigo-purple-grad",
      glow: "from-indigo-500/10 to-purple-500/10"
    }
  ];

  // Client-Focused Structured Data (JSON-LD)
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://nexasoft.uk/about#webpage",
        "name": "About NexaSoft – Customer-First Software Engineering | Founder & Vision",
        "description": "Discover NexaSoft: a client-centric software development company based in Sri Lanka, led by Founder Rawufdeen Mohamad Riza (BEng Hons). We build custom software solutions tailored to customer expectations locally and worldwide.",
        "url": "https://nexasoft.uk/about",
        "mainEntity": {
          "@type": "Organization",
          "@id": "https://nexasoft.uk/#organization",
          "name": "NexaSoft",
          "url": "https://nexasoft.uk",
          "logo": {
            "@type": "ImageObject",
            "url": "https://nexasoft.uk/favicon-512x512.png",
            "width": 512,
            "height": 512
          },
          "description": "NexaSoft is a customer-first software engineering company founded in Sri Lanka, crafting custom web applications, mobile apps, and POS solutions that exceed client expectations across the UK, UAE, Australia, and worldwide.",
          "founder": {
            "@type": "Person",
            "name": founder.name,
            "jobTitle": founder.role,
            "description": "BEng (Hons) in Software Engineering graduate and Founder of NexaSoft, leading full-cycle customer-focused software development.",
            "image": "https://nexasoft.uk/Rizas_Image.jpeg",
            "sameAs": [founder.linkedin, founder.github]
          },
          "areaServed": [
            { "@type": "Country", "name": "Sri Lanka" },
            { "@type": "Country", "name": "United Kingdom" },
            { "@type": "Country", "name": "United Arab Emirates" },
            { "@type": "Country", "name": "Australia" },
            { "@type": "Country", "name": "New Zealand" }
          ],
          "sameAs": ["https://www.linkedin.com/company/nexasoft-site"]
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nexasoft.uk/" },
          { "@type": "ListItem", "position": 2, "name": "About Us", "item": "https://nexasoft.uk/about" }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white overflow-hidden relative">
      {/* SVG Gradient Definitions */}
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="cyan-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="amber-orange-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
          <linearGradient id="indigo-purple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="fuchsia-pink-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e879f9" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
      </svg>

      <Helmet>
        {/* Primary Meta Tags */}
        <title>About NexaSoft | Customer-First Software Company – Sri Lanka & Worldwide</title>
        <meta
          name="description"
          content="Learn about NexaSoft's customer-first software engineering. Founded by Rawufdeen Mohamad Riza (BEng Hons), we deliver custom web apps, mobile solutions, and POS systems tailored to your exact expectations."
        />
        <meta
          name="keywords"
          content="about nexasoft, customer first software company, rawufdeen mohamad riza, custom software development, software company sri lanka, web development company sri lanka, client satisfaction software, offshore software developers, dedicated software team"
        />
        <link rel="canonical" href="https://nexasoft.uk/about" />

        {/* Hreflang */}
        <link rel="alternate" hreflang="x-default" href="https://nexasoft.uk/about" />
        <link rel="alternate" hreflang="en" href="https://nexasoft.uk/about" />
        <link rel="alternate" hreflang="en-LK" href="https://nexasoft.uk/about" />
        <link rel="alternate" hreflang="en-GB" href="https://nexasoft.uk/about" />
        <link rel="alternate" hreflang="en-AE" href="https://nexasoft.uk/about" />
        <link rel="alternate" hreflang="en-AU" href="https://nexasoft.uk/about" />
        <link rel="alternate" hreflang="en-NZ" href="https://nexasoft.uk/about" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="NexaSoft" />
        <meta property="og:url" content="https://nexasoft.uk/about" />
        <meta property="og:title" content="About NexaSoft | Customer-First Software Engineering" />
        <meta
          property="og:description"
          content="We build custom software solutions engineered around your exact business vision and customer satisfaction."
        />
        <meta property="og:image" content="https://nexasoft.uk/og-image.png" />
        <meta property="og:image:alt" content="NexaSoft – Customer-First Software Solutions" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:locale:alternate" content="en_GB" />
        <meta property="og:locale:alternate" content="en_AU" />
        <meta property="og:locale:alternate" content="en_AE" />

        {/* Twitter / X Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@nexasoftuk" />
        <meta name="twitter:url" content="https://nexasoft.uk/about" />
        <meta name="twitter:title" content="About NexaSoft | Customer-First Software Engineering" />
        <meta
          name="twitter:description"
          content="We build custom software solutions engineered around your exact business vision and customer satisfaction."
        />
        <meta name="twitter:image" content="https://nexasoft.uk/og-image.png" />
        <meta name="twitter:image:alt" content="NexaSoft – Customer-First Software Solutions" />

        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* Background Grid */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black"
        style={{
          backgroundImage:
            "linear-gradient(rgba(30, 41, 59, 0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 41, 59, 0.7) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      {/* Neon Glow Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-24 relative z-10 space-y-24">
        {/* ─── HERO SECTION ─── */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide mb-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Customer First · Solutions Built for Real Results
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(6,182,212,0.35)]">
              About NexaSoft
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            We don’t just write code — we build custom software solutions engineered around your exact expectations, workflow, and long-term success. Your satisfaction is our primary benchmark.
          </p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>

          {/* Quick Real Client Trust Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">100%</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Customer-First Focus</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">6+</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Projects Delivered</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">99.9%</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Reliability & Uptime</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
              <div className="text-2xl sm:text-3xl font-black text-cyan-400">6 Mo</div>
              <div className="text-xs text-gray-400 mt-1 font-medium">Free Warranty & Support</div>
            </div>
          </div>
        </div>

        {/* ─── CUSTOMER-FIRST PHILOSOPHY & PROMISE ─── */}
        <div className="relative group overflow-hidden bg-gradient-to-br from-cyan-950/30 via-slate-900/50 to-indigo-950/30 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 lg:p-12 shadow-2xl">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              Our Core Philosophy
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              We Deliver What You <span className="text-cyan-400">Really Need</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Every business is unique. We never push pre-packaged, bloated software that doesn’t fit. We work closely with you as an extension of your team, understanding your daily challenges to build an intuitive, powerful solution that exceeds your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {customerPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-950/60 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 text-cyan-400">
                    <pillar.icon className="w-5 h-5" style={{ fill: `url(#${pillar.grad})` }} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── MEET THE FOUNDER SECTION (PROFESSIONAL SPOTLIGHT) ─── */}
        <div id="founder" className="space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              Leadership & Hands-On Engineering
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Meet the <span className="text-cyan-400">Founder</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              A software engineer dedicated to working directly with clients to turn their vision into high-performance digital products.
            </p>
          </div>

          {/* Founder Feature Spotlight Card */}
          <div className="bg-gradient-to-br from-slate-900/90 via-slate-950/80 to-slate-900/90 border border-cyan-500/30 rounded-3xl p-8 lg:p-12 backdrop-blur-xl shadow-[0_0_40px_rgba(6,182,212,0.12)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Founder Photo & Profile */}
              <div className="lg:col-span-5 flex flex-col items-center text-center">
                <div className="relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>

                  <div className="relative rounded-2xl overflow-hidden border-2 border-cyan-400/50 bg-slate-950 shadow-2xl w-64 sm:w-72 aspect-[3/4] flex items-center justify-center">
                    {!imgError ? (
                      <img
                        src={founder.image}
                        alt={`${founder.name} – ${founder.role}`}
                        width="288"
                        height="384"
                        loading="lazy"
                        decoding="async"
                        onError={() => {
                          if (founder.fallbackImage) {
                            const img = new Image();
                            img.src = founder.fallbackImage;
                          }
                          setImgError(true);
                        }}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-cyan-950 via-slate-900 to-indigo-950 flex flex-col items-center justify-center p-6 text-center">
                        <svg className="w-24 h-24 text-cyan-500/40 mb-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="7" r="4" fill="currentColor" />
                          <path d="M12 14c-4.418 0-8 3.582-8 8h16c0-4.418-3.582-8-8-8z" fill="currentColor" />
                        </svg>
                        <span className="text-sm font-semibold text-cyan-300">{founder.name}</span>
                      </div>
                    )}

                    {/* Gradient Overlay at Bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/15 to-transparent"></div>

                    {/* Floating Badge on Photo */}
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <span className="inline-block px-3.5 py-1 text-[11px] font-black uppercase tracking-widest text-white bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full shadow-lg border border-white/20 backdrop-blur-sm">
                        {founder.titleBadge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="mt-6 space-y-1.5 w-full">
                  <h3 className="text-2xl font-black text-white tracking-wide">
                    {founder.name}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-300">
                    {founder.role}
                  </p>
                  <p className="text-xs text-gray-300 font-medium flex items-center justify-center gap-1.5">
                    <FaGraduationCap className="text-cyan-400 w-3.5 h-3.5 flex-shrink-0" />
                    <span>{founder.education}</span>
                  </p>
                  <p className="text-xs text-gray-400 flex items-center justify-center gap-1.5 pt-0.5">
                    <FaMapMarkerAlt className="text-cyan-400/80 w-3 h-3 flex-shrink-0" />
                    <span>{founder.location}</span>
                  </p>
                </div>

                {/* Direct Professional Links */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5 w-full">
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full text-xs font-semibold transition-all duration-300 hover:scale-105"
                  >
                    <FaLinkedin className="w-3.5 h-3.5 text-cyan-400" />
                    LinkedIn
                  </a>
                  <a
                    href={founder.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/80 hover:bg-slate-800 text-gray-300 border border-slate-700/60 rounded-full text-xs font-semibold transition-all duration-300 hover:text-white"
                  >
                    <FaGithub className="w-3.5 h-3.5 text-gray-300" />
                    GitHub
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold rounded-full text-xs transition-all duration-300 shadow-md hover:scale-105"
                  >
                    Direct Consultation
                  </Link>
                </div>
              </div>

              {/* Right Column: Founder's Commitment to Client Satisfaction */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Founder Quote */}
                <div className="relative p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/20 backdrop-blur-sm">
                  <div className="text-cyan-400 text-3xl font-serif leading-none mb-2">“</div>
                  <p className="text-gray-200 text-sm sm:text-base italic leading-relaxed">
                    {founder.quote}
                  </p>
                  <div className="mt-3 text-right">
                    <span className="text-xs font-bold text-cyan-400">— {founder.preferredName}</span>
                    <span className="text-xs text-gray-500 ml-1">· Founder, NexaSoft</span>
                  </div>
                </div>

                {/* Professional Vision Statement */}
                <div className="space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed">
                  <p>{founder.message}</p>
                </div>

                {/* Founder's 3 Customer Commitments */}
                <div className="pt-2 space-y-3">
                  <h4 className="text-xs font-black text-cyan-300/90 uppercase tracking-widest flex items-center gap-2">
                    <FaHandshake className="text-cyan-400 w-4 h-4" />
                    Our Personal Promise to Every Client
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {founder.commitments.map((comm, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-slate-950/40 border border-slate-800/60 flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <FaCheck className="w-2.5 h-2.5 text-cyan-400" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-white">{comm.title}</h5>
                          <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{comm.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Core Solutions Provided */}
                <div className="pt-2">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2.5">
                    Solutions We Build for Clients
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {founder.capabilities.map((cap, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-semibold rounded-lg bg-slate-800/80 text-cyan-300/90 border border-slate-700/60 hover:border-cyan-500/40 transition-colors"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── HOW WE SATISFY OUR CLIENTS (WORKFLOW) ─── */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              The NexaSoft Experience
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              How We Work With You to <span className="text-cyan-400">Guarantee Success</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              A customer-centric journey designed to remove stress and deliver the exact system you envisioned.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Deep Discovery",
                desc: "We discuss your exact requirements, target users, and workflow challenges to outline a crystal-clear project scope."
              },
              {
                step: "02",
                title: "Prototype & Align",
                desc: "We design modern interactive mockups so you can see, test, and refine your system before heavy coding begins."
              },
              {
                step: "03",
                title: "Agile Sprints & Demos",
                desc: "We develop in fast, weekly milestones with live progress demos, incorporating your feedback at every iteration."
              },
              {
                step: "04",
                title: "Launch & 6-Mo Care",
                desc: "We deploy cleanly, train your team, and provide 6 months of free warranty support so your business runs smoothly."
              }
            ].map((phase, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 relative group"
              >
                <div className="text-3xl font-black text-cyan-500/20 group-hover:text-cyan-400/40 transition-colors mb-3">
                  {phase.step}
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {phase.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ─── CORE VALUES SECTION ─── */}
        <div className="space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Our <span className="text-cyan-400">Core Values</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
              The fundamental standards guiding our relationship with every client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="bg-slate-900/40 backdrop-blur-md p-8 rounded-3xl border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-500 hover:-translate-y-1.5 group overflow-hidden relative shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]"
              >
                <div className={`absolute -right-16 -top-16 w-36 h-36 bg-gradient-to-br ${value.glow} rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700`}></div>

                <div className="relative z-10 flex gap-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0 group-hover:border-cyan-400 group-hover:shadow-[0_0_12px_rgba(6,182,212,0.3)] transition-all duration-300">
                    <value.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" style={{ fill: `url(#${value.grad})` }} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ─── WHY CLIENTS TRUST US & DIRECT CTA ─── */}
        <div className="bg-gradient-to-br from-cyan-900/20 via-slate-900/45 to-indigo-900/20 backdrop-blur-md border border-cyan-500/20 rounded-3xl p-10 lg:p-12 text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

          <h2 className="text-3xl font-bold text-white relative z-10">
            Ready to Build a Solution Tailored to <span className="text-cyan-400">Your Vision?</span>
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-sm sm:text-base relative z-10 leading-relaxed">
            Tell us about your business goals. We’ll provide an honest assessment, clear recommendations, and a dedicated roadmap designed around your budget and schedule.
          </p>

          <div className="mt-10 relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 text-base font-bold text-black bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full hover:from-cyan-300 hover:to-cyan-400 transition-all duration-300 shadow-lg hover:shadow-cyan-400/40 hover:scale-105 transform cursor-pointer"
            >
              Get a Free Project Consultation
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center px-8 py-4 text-base font-semibold text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-full transition-all duration-300 hover:border-cyan-400/50"
            >
              Explore Our Portfolio
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;