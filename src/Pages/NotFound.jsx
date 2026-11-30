import { Link } from "react-router-dom";
import { FaHome, FaArrowRight } from "react-icons/fa";
import SEO from "../Components/SEO";

const NotFound = () => {
  return (
    <section className="min-h-[80vh] bg-gray-950 text-white flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <SEO
        title="Page Not Found (404) – NexaSoft"
        description="The page you are looking for does not exist on NexaSoft. Explore our custom software, web development, POS systems, and offshore engineering services."
        path="/404"
        noindex={true}
      />

      <div className="relative z-10 max-w-xl text-center space-y-6">
        <p className="text-cyan-400 font-mono text-sm font-bold uppercase tracking-widest">
          Error 404
        </p>
        <h1 className="text-4xl sm:text-5xl font-black text-white">
          Page Not Found
        </h1>
        <p className="text-gray-300 text-base leading-relaxed">
          The URL you visited doesn&apos;t exist or may have moved. You can return to our homepage or browse our software development services below.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-cyan-500 text-black font-bold hover:from-cyan-300 hover:to-cyan-400 transition-all"
          >
            <FaHome className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-cyan-500/40 text-cyan-300 font-semibold hover:bg-cyan-500/10 transition-all"
          >
            Contact Us
            <FaArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
