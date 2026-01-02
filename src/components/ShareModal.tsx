import { X, Link, MessageCircle, Facebook, Mail } from "lucide-react";
import { toast } from "sonner";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ShareModal = ({ isOpen, onClose }: ShareModalProps) => {
  if (!isOpen) return null;

  const currentUrl = window.location.href;

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(currentUrl);
    toast.success("¡Enlace copiado!");
    onClose();
  };

  const shareOptions = [
    {
      name: "Copiar enlace",
      icon: Link,
      action: handleCopyLink,
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      action: () => window.open(`https://wa.me/?text=${encodeURIComponent(currentUrl)}`, "_blank"),
    },
    {
      name: "Facebook",
      icon: Facebook,
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`, "_blank"),
    },
    {
      name: "Gmail",
      icon: Mail,
      action: () => window.open(`mailto:?body=${encodeURIComponent(currentUrl)}`, "_blank"),
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-card rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Compartir</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          {shareOptions.map((option) => (
            <button
              key={option.name}
              onClick={option.action}
              className="flex flex-col items-center gap-2 p-3 hover:bg-muted rounded-xl transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <option.icon className="w-5 h-5 text-foreground" />
              </div>
              <span className="text-xs text-muted-foreground">{option.name}</span>
            </button>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 border border-border rounded-xl text-foreground font-medium hover:bg-muted transition-colors"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default ShareModal;
