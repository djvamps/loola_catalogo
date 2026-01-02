import { Search, SlidersHorizontal } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  sortOrder: string;
  onSortChange: (order: string) => void;
}

const SearchBar = ({ value, onChange, sortOrder, onSortChange }: SearchBarProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-center w-full max-w-2xl mx-auto">
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Buscar"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="search-input pr-12"
        />
        <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-full transition-colors">
          <Search className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      <div className="relative">
        <select
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
          className="appearance-none bg-card border border-border rounded-full px-4 py-3 pr-10 text-sm font-medium text-foreground cursor-pointer hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          <option value="name-asc">Nombre: A-Z</option>
          <option value="name-desc">Nombre: Z-A</option>
          <option value="price-asc">Precio: Menor a Mayor</option>
          <option value="price-desc">Precio: Mayor a Menor</option>
        </select>
        <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      </div>
    </div>
  );
};

export default SearchBar;
