import { Link, NavLink } from "react-router-dom";
import { Home, LayoutDashboard, User, LogIn, Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "../../public/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src={Logo} className="h-8 w-auto" />
          <span className="text-xl font-semibold text-white tracking-wide">
            INFYNX
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <NavItem to="/" icon={<Home size={18} />} label="Home" />
          <NavItem to="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem to="/profile" icon={<User size={18} />} label="Profile" />
          <NavItem to="/login" icon={<LogIn size={18} />} label="Login" />
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-slate-300"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-4 bg-slate-950/90">
          <NavItem to="/" icon={<Home size={18} />} label="Home" />
          <NavItem to="/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
          <NavItem to="/profile" icon={<User size={18} />} label="Profile" />
          <NavItem to="/login" icon={<LogIn size={18} />} label="Login" />
        </div>
      )}
    </nav>
  );
}

function NavItem({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2 text-sm font-medium transition ${
          isActive ? "text-white" : "text-slate-400 hover:text-white"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}
