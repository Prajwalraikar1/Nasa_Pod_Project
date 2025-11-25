import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#0A192F]/90 backdrop-blur-md border-b border-cyan-500/20 shadow-[0_0_15px_#64FFDA50]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-extrabold text-cyan-300 drop-shadow-[0_0_7px_#64FFDA]"
        >
          🚀 NASA APOD
        </Link>

        <div className="flex gap-6 text-white font-medium">
          <Link
            to="/"
            className="hover:text-cyan-300 hover:drop-shadow-[0_0_5px_#64FFDA] duration-200"
          >
            🔭 Today
          </Link>

          <a
            href="#datepicker"
            className="hover:text-cyan-300 hover:drop-shadow-[0_0_5px_#64FFDA] duration-200"
          >
            📅 Date Picker
          </a>

          <a
            href="#recent-gallery"
            className="hover:text-cyan-300 hover:drop-shadow-[0_0_5px_#64FFDA] duration-200"
          >
            🖼 Gallery
          </a>
        </div>
      </div>
    </nav>
  );
}
