import { Link } from 'react-router';
import { Search, ShoppingCart, User } from 'lucide-react';

interface NavbarProps {
  cartCount?: number;
}

export function Navbar({ cartCount = 3 }: NavbarProps) {
  return (
    <nav className="bg-[#0A1628] border-b border-white/10 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="text-[#00B4D8] text-2xl">⬡</div>
            <span className="text-xl font-semibold text-[#00B4D8]">CYNA</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Rechercher une solution..."
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-11 pr-4 py-2.5 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#00B4D8] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Link to="/panier" className="relative p-2 hover:bg-white/5 rounded-lg transition-colors">
              <ShoppingCart className="w-6 h-6 text-gray-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#00B4D8] text-[#0A1628] text-xs font-semibold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link to="/espace-client" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <User className="w-6 h-6 text-gray-300" />
            </Link>

            <Link
              to="/connexion"
              className="px-5 py-2.5 bg-[#00B4D8] text-[#0A1628] font-medium rounded-lg hover:bg-[#0096B8] transition-colors"
            >
              Connexion
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
