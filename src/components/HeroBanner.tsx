interface HeroBannerProps {
  image: string;
  title?: string;
}

const HeroBanner = ({ image, title }: HeroBannerProps) => {
  return (
    <div className="relative w-full h-48 md:h-64 lg:h-80 overflow-hidden">
      <img
        src={image}
        alt={title || "Banner"}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
      {title && (
        <div className="absolute bottom-6 left-0 right-0 text-center">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-card">
            {title}
          </h1>
        </div>
      )}
    </div>
  );
};

export default HeroBanner;
