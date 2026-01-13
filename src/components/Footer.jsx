import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* BRAND */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">
              INFYNX
            </h3>
            <p className="text-sm leading-relaxed">
              Institutional-grade intelligence infrastructure for
              decentralized financial markets.
            </p>
          </div>

          {/* PLATFORM */}
          <div>
            <h4 className="text-white font-medium mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition">
                  About INFYNX
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition">
                  Intelligence Dashboard
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition">
                  Account
                </Link>
              </li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h4 className="text-white font-medium mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li className="opacity-70">Research & Insights</li>
              <li className="opacity-70">Methodology</li>
              <li className="opacity-70">Developer APIs</li>
            </ul>
          </div>

          {/* ACCESS */}
          <div>
            <h4 className="text-white font-medium mb-4">Access</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/login" className="hover:text-white transition">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition">
                  Request Access
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          <p>
            © {new Date().getFullYear()} INFYNX. All rights reserved.
          </p>
          <p className="opacity-70">
            Intelligence is infrastructure.
          </p>
        </div>
      </div>
    </footer>
  );
}
