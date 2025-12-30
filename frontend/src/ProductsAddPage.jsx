import { useEffect, useRef, useState } from "react";
import { useDispatch } from 'react-redux'
import { setCurrentPage } from './store'

export default function ProductsAddPage() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const nameRef = useRef(null);
  const dispatch = useDispatch()

  // autofocus first field on mount
  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.description || !formData.price) {
      alert("Please fill in all required fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          image: formData.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
          stock: 0,
          category: "",
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to add product');
      }

      const result = await response.json();
      
      if (result.success) {
        alert("Product added successfully!");
        setFormData({ name: "", description: "", price: "", image: "" });
        dispatch(setCurrentPage('display'));
        nameRef.current?.focus();
      } else {
        setError(result.error || 'Failed to add product');
      }
    } catch (err) {
      setError(err.message || 'Failed to add product. Check console for details.');
      console.error('Error adding product:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () =>
    setFormData({ name: "", description: "", price: "", image: "" });

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body p-4">
            <h2 className="h4 mb-3">Add New Product</h2>

            {error && <div className="alert alert-danger mb-3">{error}</div>}

            <div className="mb-3">
              <label className="form-label fw-semibold">Product Name *</label>
              <input
                ref={nameRef}
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                disabled={loading}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Description *</label>
              <textarea
                className="form-control"
                rows="4"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description"
                disabled={loading}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Price ($) *</label>
              <input
                type="number"
                className="form-control"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                placeholder="0.00"
                disabled={loading}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Image URL</label>
              <input
                type="url"
                className="form-control"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg (optional)"
                disabled={loading}
              />
              <small className="text-muted">Leave empty to use a default image.</small>
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Adding...' : 'Add Product'}
              </button>
              <button className="btn btn-outline-secondary" onClick={handleClear} disabled={loading}>
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
