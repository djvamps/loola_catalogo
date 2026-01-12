import { useParams, useNavigate } from "react-router-dom";
import { products } from "@/data/products";

const ProductSheet = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
          <button onClick={() => navigate(-1)} className="btn-primary">
            Volver
          </button>
        </div>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const handleWhatsApp = () => {
    const phoneNumber = "51999999999"; // reemplazar por número real
    const message = `Hola, me interesa el producto \"${product.name}\". ¿Está disponible?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-background p-6 print:p-0">
      <div className="max-w-3xl mx-auto bg-card p-6 rounded-lg shadow-md print:shadow-none">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Ficha de producto</h1>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate(-1)} className="header-btn header-btn-outline">
              Volver
            </button>
            <button onClick={handlePrint} className="header-btn header-btn-primary">
              Imprimir
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="w-full">
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
            <p className="text-xl font-semibold mb-4">{product.currency}{product.price.toFixed(2)}</p>
            {product.description && <p className="mb-4">{product.description}</p>}

            <p className="text-sm text-muted-foreground">Categoría: {product.category}</p>

            <div className="mt-6 flex gap-3">
              <button onClick={handleWhatsApp} className="btn-whatsapp-large">
                Contactar por WhatsApp
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 text-sm text-muted-foreground print:hidden">
          <p>Ficha generada desde WiLoza Polos — imprime para uso físico.</p>
        </div>
      </div>
    </div>
  );
};

export default ProductSheet;
