import { useEffect, useState } from "react";

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);

  // if card receives a different product, reset button state
  useEffect(() => {
    setAdded(false);
  }, [product?.id]);

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          quantity: 1,
          totalAmount: product.price,
        })
      });

      if (response.ok) {
        setAdded(true);
        alert(`${product.name} added to cart!`);
      } else {
        alert('Failed to add to cart');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Error adding to cart');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={product.image}
        alt={product.name}
        className="card-img-top"
        style={{ height: 250, objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h3 className="h5 card-title">{product.name}</h3>
        <p className="card-text text-muted flex-grow-1">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <span className="h5 text-primary mb-0">${product.price.toFixed(2)}</span>
          <button
            className={`btn btn-${added ? "success" : "primary"}`}
            onClick={handleAddToCart}
            disabled={added || loading}
          >
            {loading ? "Adding..." : added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
