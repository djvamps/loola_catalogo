import { useState } from 'react';
import { Edit, MoreHorizontal, Trash2, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface Product {
  id: string;
  name: string;
  sku: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  updated_at: string;
  category?: { name: string } | null;
}

interface ProductsTableProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (productId: string) => void;
  isLoading?: boolean;
}

export const ProductsTable = ({
  products,
  onEdit,
  onDelete,
  isLoading,
}: ProductsTableProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <Package className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium text-foreground">No hay productos</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Comienza agregando tu primer producto
        </p>
      </div>
    );
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="w-[400px]">
              <div className="flex items-center gap-2">
                Producto
                <button className="text-muted-foreground hover:text-foreground">↕</button>
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                Actualizado
                <button className="text-muted-foreground hover:text-foreground">↕</button>
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                Precio
                <button className="text-muted-foreground hover:text-foreground">↕</button>
              </div>
            </TableHead>
            <TableHead>
              <div className="flex items-center gap-2">
                Existencias
                <button className="text-muted-foreground hover:text-foreground">↕</button>
              </div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} className="hover:bg-muted/30">
              <TableCell>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-6 h-6 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{product.name}</h4>
                    {product.sku && (
                      <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
                    )}
                    <div className="flex items-center gap-3 mt-1">
                      <button
                        onClick={() => onEdit(product)}
                        className="text-sm text-primary hover:underline"
                      >
                        Editar
                      </button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className="text-sm text-primary hover:underline flex items-center gap-1">
                            Acciones <span className="text-xs">▼</span>
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                          <DropdownMenuItem onClick={() => onEdit(product)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => onDelete(product.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  <p className="text-foreground">
                    {format(new Date(product.updated_at), 'dd/MM/yyyy', { locale: es })}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    a las {format(new Date(product.updated_at), 'HH:mm', { locale: es })}
                  </p>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <span className="font-medium text-foreground">
                    S/ {product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => onEdit(product)}
                    className="block text-sm text-primary hover:underline mt-1"
                  >
                    Editar
                  </button>
                </div>
              </TableCell>
              <TableCell>
                <div>
                  <span className="font-medium text-foreground">{product.stock}</span>
                  <button
                    onClick={() => onEdit(product)}
                    className="block text-sm text-primary hover:underline mt-1"
                  >
                    Editar
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
