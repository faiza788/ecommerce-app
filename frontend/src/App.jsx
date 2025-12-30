import { useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux'
import ProductsDisplayPage from "./ProductsDisplayPage";
import ProductsAddPage from "./ProductsAddPage";
import { setCurrentPage, setProducts } from './store'

export default function App() {
  const dispatch = useDispatch()
  const currentPage = useSelector(state => state.ui.currentPage)
  const products = useSelector(state => state.products)

  // Load products from backend on app start
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'https://ecommerce-app-e4qr.onrender.com';
        const response = await fetch(`${apiUrl}/api/products`);
        const data = await response.json();

        console.log("Products API response:", data);

        if (data.success) {
          dispatch(setProducts(data.data));
        }
      } catch (error) {
        console.error('Error loading products:', error);
      }
    };
    loadProducts();
  }, [dispatch]);

  // update tab title and scroll to top on page switch
  useEffect(() => {
    document.title =
      currentPage === "display"
        ? `Store • ${products.length} products`
        : "Store • Add Product";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage, products.length]);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4 m-0">E-Commerce Store</h1>
        <div className="btn-group">
          <button
            className={`btn btn-${currentPage === "display" ? "primary" : "outline-primary"}`}
            onClick={() => dispatch(setCurrentPage('display'))}
          >
            Products
          </button>
          <button
            className={`btn btn-${currentPage === "add" ? "primary" : "outline-primary"}`}
            onClick={() => dispatch(setCurrentPage('add'))}
          >
            Add Product
          </button>
        </div>
      </div>

      {currentPage === "display" ? (
        <ProductsDisplayPage />
      ) : (
        <ProductsAddPage />
      )}
    </div>
  );
}
