import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { AdminHeader } from '@/components/admin/AdminHeader';
import { ProductsTable } from '@/components/admin/ProductsTable';
import { ProductFilters } from '@/components/admin/ProductFilters';
import { ProductFormModal } from '@/components/admin/ProductFormModal';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import type { User } from '@supabase/supabase-js';

interface Product {
  id: string;
  name: string;
  sku: string | null;
  description: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  category_id: string | null;
  is_active: boolean;
  updated_at: string;
  category?: { name: string } | null;
}

interface Category {
  id: string;
  name: string;
}

export default function AdminProducts() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isSaving, setIsSaving] = useState(false);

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
      fetchProducts();
      fetchCategories();
    }
  }, [user]);

  const fetchProducts = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(name)
      `)
      .order('updated_at', { ascending: false });

    if (error) {
      toast.error('Error al cargar productos');
    } else {
      setProducts(data || []);
    }
    setIsLoading(false);
  };

  const fetchCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('id, name')
      .order('name');

    if (error) {
      toast.error('Error al cargar categorías');
    } else {
      setCategories(data || []);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (productId: string) => {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;

    const { error } = await supabase.from('products').delete().eq('id', productId);

    if (error) {
      toast.error('Error al eliminar producto');
    } else {
      toast.success('Producto eliminado');
      fetchProducts();
    }
  };

  const handleSubmit = async (data: any) => {
    setIsSaving(true);

    const productData = {
      name: data.name,
      sku: data.sku || null,
      description: data.description || null,
      price: data.price,
      stock: data.stock,
      image_url: data.image_url || null,
      category_id: data.category_id || null,
      is_active: data.is_active,
    };

    if (data.id) {
      const { error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', data.id);

      if (error) {
        toast.error('Error al actualizar producto');
      } else {
        toast.success('Producto actualizado');
        setIsModalOpen(false);
        setEditingProduct(null);
        fetchProducts();
      }
    } else {
      const { error } = await supabase.from('products').insert([productData]);

      if (error) {
        toast.error('Error al crear producto');
      } else {
        toast.success('Producto creado');
        setIsModalOpen(false);
        fetchProducts();
      }
    }

    setIsSaving(false);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.sku?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    const matchesCategory =
      selectedCategory === 'all' || product.category_id === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalProducts = products.length;
  const uncategorizedCount = products.filter((p) => !p.category_id).length;

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />

      <div className="flex-1 flex flex-col">
        <AdminHeader
          title="Productos"
          subtitle="Gestione sus productos y anuncios en un solo lugar"
          userEmail={user?.email}
        />

        <main className="flex-1 p-6">
          {/* Stats */}
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Sin categoría</span>
              <span className="w-4 h-4 rounded-full bg-muted flex items-center justify-center text-xs">
                ?
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">{uncategorizedCount}</p>
          </div>

          {/* Filters and Actions */}
          <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
            <ProductFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              categories={categories}
            />

            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <FileText className="w-4 h-4" />
                Generar PDF
              </Button>
              <Button
                onClick={() => {
                  setEditingProduct(null);
                  setIsModalOpen(true);
                }}
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Registrar un producto
              </Button>
            </div>
          </div>

          {/* Products Table */}
          <ProductsTable
            products={filteredProducts}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isLoading={isLoading}
          />
        </main>
      </div>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleSubmit}
        product={editingProduct}
        categories={categories}
        isLoading={isSaving}
      />
    </div>
  );
}
