import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

export default function ProductsDisplayPage() {
  const products = useSelector((state) => state.products);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState(products);

  // recompute list when products or query changes
  useEffect(() => {
    const q = query.trim().toLowerCase();
    setFiltered(
      q
        ? products.filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.description.toLowerCase().includes(q)
          )
        : products
    );
  }, [products, query]);

  // simple analytics/log on mount
  useEffect(() => {
    // console.log("Products page mounted");
    return () => {
      // console.log("Products page unmounted");
    };
  }, []);

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <input
          className="form-control"
          placeholder="Search products…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="text-muted small">{filtered.length} shown</span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center text-muted py-5">No matching products</div>
      ) : (
        <div className="row g-4">
          {filtered.map((p) => (
            <div key={p.id} className="col-md-6 col-lg-4">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
