import { Link } from "react-router-dom";

function Navbar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex gap-6">
      <Link
        to="/about"
        onClick={onNavigate}
        className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-800"
      >
        درباره‌ما
      </Link>
    </nav>
  );
}

export default Navbar;
