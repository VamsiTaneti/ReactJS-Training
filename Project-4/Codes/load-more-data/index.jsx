import React,{useState,useEffect} from 'react';
import './styles.css';

export default function LoadMoreData() {
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const MAX_PRODUCTS = 100;
  const LIMIT = 20;
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const skip = count * LIMIT;
        const params = new URLSearchParams();
        params.append('limit', LIMIT);
        params.append('skip', skip);

        const base = ['https:/', 'dummyjson.com', 'products'].join('/');
        const response = await fetch(base + '?' + params.toString());
        const data = await response.json();

        if (data && data.products) {
          setProducts((prevProducts) => {
            const existingIds = new Set(prevProducts.map((p) => p.id));
            const uniqueNewProducts = data.products.filter(
              (p) => !existingIds.has(p.id)
            );
            return [...prevProducts, ...uniqueNewProducts];
          });
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [count]);

  const isMaxReached = products.length >= MAX_PRODUCTS;

  return (
    <div className="container">
      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <img src={item.thumbnail} alt={item.title} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <div className="bottom-controls">
        <button
          onClick={() => setCount(count + 1)}
          disabled={loading || isMaxReached}
          className="load-more-btn"
        >
          {loading ? 'Loading...' : 'Load More Products'}
        </button>

        {isMaxReached && (
          <p className="limit-message">You have reached to 100 products</p>
        )}
      </div>
    </div>
  );
}
