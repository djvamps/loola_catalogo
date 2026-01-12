import { Plus, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Product } from "@/data/products";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleAdd = () => {
    onAddToCart(product);
    toast.success(`${product.name} añadido al carrito`);
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="product-card overflow-hidden animate-fade-in">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <h3 className="font-medium text-foreground text-sm mb-1 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-lg font-bold text-foreground mb-4">
          {product.currency}{product.price.toFixed(2)}
        </p>

        <div className="flex gap-2">
          <button
            onClick={handleAdd}
            className="btn-add flex-1 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Añadir
          </button>
          
          <button 
            onClick={handleViewDetails}
            className="p-2 border border-border rounded-lg hover:bg-muted transition-colors"
          >
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
