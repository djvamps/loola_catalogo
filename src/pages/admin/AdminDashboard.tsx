import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingCart, Users, TrendingUp } from 'lucide-react';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { supabase } from '@/integrations/supabase/client';
import type { User } from '@supabase/supabase-js';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
}

const StatCard = ({ title, value, icon, trend }: StatCardProps) => (
  <div className="bg-card rounded-xl border border-border p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-3xl font-bold text-foreground mt-2">{value}</p>
        {trend && (
          <p className="text-sm text-success mt-1">
            <TrendingUp className="w-4 h-4 inline mr-1" />
            {trend}
          </p>
        )}
      </div>
      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
        {icon}
      </div>
    </div>
  </div>
);

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    clients: 0,
  });

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        navigate('/auth');
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        navigate('/auth');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (user) {
      fetchStats();
    }
  }, [user]);

  const fetchStats = async () => {
    const { count: productsCount } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true });

    setStats({
      products: productsCount || 0,
      orders: 0,
      clients: 0,
    });
  };

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <div className="flex-1 flex flex-col">
        <AdminHeader
          title="Dashboard"
          subtitle="Bienvenido de vuelta"
          userEmail={user?.email}
        />

        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="Productos"
              value={stats.products}
              icon={<Package className="w-6 h-6 text-primary" />}
            />
            <StatCard
              title="Pedidos"
              value={stats.orders}
              icon={<ShoppingCart className="w-6 h-6 text-primary" />}
            />
            <StatCard
              title="Clientes"
              value={stats.clients}
              icon={<Users className="w-6 h-6 text-primary" />}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
