import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Minus, Plus } from "lucide-react";
import { useState } from "react";
import Header from "@/components/Header";
import { products } from "@/data/products";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={0} storeName="loolanailssupply" />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Producto no encontrado</h1>
            <button
              onClick={() => navigate("/")}
              className="btn-primary"
            >
              Volver a inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (delta: number) => {
    const newQuantity = Math.max(1, quantity + delta);
    setQuantity(newQuantity);
  };

  const handleWhatsApp = () => {
    const message = `Hola, me interesa comprar ${quantity} ${quantity === 1 ? 'unidad' : 'unidades'} de "${product.name}" a ${product.currency}${product.price.toFixed(2)} c/u. Total: ${product.currency}${(product.price * quantity).toFixed(2)}`;
    const phoneNumber = "51999999999"; // Reemplazar con tu número de WhatsApp
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={0} storeName="loolanailssupply" />
      
      <div className="container mx-auto px-4 py-8">
        {/* Botón volver */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Volver a productos
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Imagen del producto */}
          <div className="flex items-center justify-center">
            <div className="w-full aspect-square bg-muted rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Información del producto */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {product.name}
            </h1>

            <p className="text-muted-foreground mb-6">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </p>

            {/* Descripción */}
            {product.description && (
              <p className="text-lg text-foreground mb-8 leading-relaxed">
                {product.description}
              </p>
            )}
            
            {/* Tabla de precios prolija */}
<div className="mt-4 overflow-hidden rounded-lg border border-gray-200">
  <table className="w-full text-sm text-left">
    <thead className="bg-gray-50 text-gray-600 font-medium">
      <tr>
        <th className="px-4 py-2">Cantidad</th>
        <th className="px-4 py-2 text-right">Precio x Und.</th>
      </tr>
    </thead>
    <tbody className="divide-y divide-gray-200">
      {product.wholesale?.map((item, index) => (
        <tr key={index} className="hover:bg-gray-50">
          <td className="px-4 py-2 text-gray-700">{item.cant}</td>
          <td className="px-4 py-2 text-right font-bold text-green-700">
            S/ {item.price.toFixed(2)}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

            

            {/* Selector de cantidad */}
            <div className="mb-8 mt-8">
              <p className="text-sm text-muted-foreground mb-4">Cantidad</p>
              <div className="flex items-center gap-4 border border-border rounded-lg w-fit p-2">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="p-2 hover:bg-muted rounded transition-colors"
                  disabled={quantity <= 1}
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="text-xl font-bold min-w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="p-2 hover:bg-muted rounded transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="mb-8 p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Total</p>
              <p className="text-3xl font-bold text-foreground">
                {product.currency}{(product.price * quantity).toFixed(2)}
              </p>
            </div>

            {/* Botón WhatsApp */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => navigate(`/product/${product.id}/sheet`)}
                className="w-full py-3 px-4 rounded-lg border border-border bg-card hover:bg-muted transition-colors font-medium"
              >
                Ver ficha imprimible
              </button>

              <button
                onClick={handleWhatsApp}
                className="btn-whatsapp-large w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg"
              >
              <svg
                className="w-6 h-6 inline-block mr-3"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.869 1.176l-.348.205-.36-.056c-1.227-.196-2.389-.696-3.285-1.470l-.343-.265-.447.144c-1.544.513-2.851 1.645-3.583 3.179-.779 1.686-.285 3.42.655 4.853.321.451.778 1.050 1.539 1.735l.346.325-.07.484c-.441 3.02.826 5.319 2.840 6.592.501.331 1.04.595 1.591.773l.342.11.458-.149c1.816-.594 3.592-1.928 4.206-3.666.365-.978.465-2.142.361-3.089l-.035-.306.145-.347c.594-1.417.922-2.598.922-4.289-.001-1.330-.235-2.87-.704-3.986l-.121-.29zm8.817-2.979C19.289 2.431 15.821 0 12 0 5.925 0 .97 4.955.97 11.03c0 1.922.417 3.829 1.218 5.545L.08 23.693l6.231-1.641c1.748.888 3.711 1.354 5.691 1.354 6.075 0 11.03-4.955 11.03-11.03 0-2.952-1.214-5.754-3.426-7.793z" />
              </svg>
              Comprar por WhatsApp
            </button>
          </div>

            {/* Características adicionales */}
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-lg font-semibold mb-4">Información adicional</h3>
              <ul className="space-y-3 text-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>100% algodón de alta calidad</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Envío rápido a todo el Perú</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✓</span>
                  <span>Garantía de satisfacción</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
