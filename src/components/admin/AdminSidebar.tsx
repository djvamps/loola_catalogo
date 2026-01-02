import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  ShoppingCart,
  Package,
  Users,
  UserCheck,
  Rocket,
  BookOpen,
  HelpCircle,
  Sparkles,
  MessageSquare,
  Heart,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  hasSubmenu?: boolean;
}

const NavItem = ({ to, icon, label, isActive, hasSubmenu }: NavItemProps) => (
  <Link
    to={to}
    className={cn(
      'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
      isActive
        ? 'bg-primary/10 text-primary border-l-4 border-primary'
        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
    )}
  >
    {icon}
    <span>{label}</span>
    {hasSubmenu && <ChevronLeft className="w-4 h-4 ml-auto rotate-180" />}
  </Link>
);

export const AdminSidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { to: '/admin', icon: <Home className="w-5 h-5" />, label: 'Inicio' },
    { to: '/admin/orders', icon: <ShoppingCart className="w-5 h-5" />, label: 'Pedidos' },
    { to: '/admin/products', icon: <Package className="w-5 h-5" />, label: 'Productos' },
    { to: '/admin/clients', icon: <Users className="w-5 h-5" />, label: 'Clientes' },
    { to: '/admin/vendors', icon: <UserCheck className="w-5 h-5" />, label: 'Vendedores' },
    { to: '/admin/impulse', icon: <Rocket className="w-5 h-5" />, label: 'Impulse', hasSubmenu: true },
    { to: '/', icon: <BookOpen className="w-5 h-5" />, label: 'Catálogo' },
  ];

  const bottomNavItems = [
    { to: '/admin/help', icon: <HelpCircle className="w-5 h-5" />, label: 'Ayuda' },
    { to: '/admin/news', icon: <Sparkles className="w-5 h-5" />, label: 'Novedades' },
    { to: '/admin/suggestions', icon: <MessageSquare className="w-5 h-5" />, label: 'Sugerencias' },
    { to: '/admin/recommend', icon: <Heart className="w-5 h-5" />, label: 'Recomendar' },
  ];

  return (
    <aside className="w-64 bg-sidebar-background border-r border-sidebar-border min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Package className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-foreground">MiTienda</h1>
            <p className="text-xs text-muted-foreground">Panel de Administración</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            isActive={currentPath === item.to}
            hasSubmenu={item.hasSubmenu}
          />
        ))}
      </nav>

      {/* Bottom Navigation */}
      <nav className="p-3 border-t border-sidebar-border space-y-1">
        {bottomNavItems.map((item) => (
          <NavItem
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            isActive={currentPath === item.to}
          />
        ))}
      </nav>
    </aside>
  );
};
