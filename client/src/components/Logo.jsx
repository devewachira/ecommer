import { ShoppingCart } from "lucide-react";

const Logo = () => {
  return (
    <div className="flex items-center gap-1">
      <span className="text-2xl font-bold tracking-tight text-primary">
        CHRIS
      </span>
      <ShoppingCart className="w-6 h-6 text-accent" strokeWidth={2.5} />
      <span className="text-2xl font-bold tracking-tight text-primary">
        UB
      </span>
    </div>
  );
};

export default Logo;
