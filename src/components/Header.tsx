import { ShoppingBag, Settings, Share2, LogIn } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import ShareModal from "./ShareModal";

interface HeaderProps {
  cartCount: number;
  storeName: string;
  storeLogo?: string;
}

const Header = ({ cartCount, storeName, storeLogo }: HeaderProps) => {
  const [isShareOpen, setIsShareOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              {storeLogo ? (
                <img
                  src={storeLogo}
                  alt={storeName}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">
                    {storeName.charAt(0)}
                  </span>
                </div>
              )}
              <span className="font-semibold text-lg text-foreground">{storeName}</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">
                Inicio
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Quiénes somos
              </a>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsShareOpen(true)}
                className="header-btn header-btn-outline flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Compartir</span>
              </button>
              
              <Link to="/auth" className="header-btn header-btn-outline p-2 flex items-center gap-2">
                <LogIn className="w-4 h-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>

              <button className="header-btn header-btn-outline p-2 relative">
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-medium">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} />
    </>
  );
};

export default Header;
