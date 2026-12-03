import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, status, error, view, onRetry, onUpdated }) {
  const isLowStockView = view === 'low-stock';

  if (status === 'loading') {
    return (
      <div className="list-state" role="status" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <p>Cargando productos…</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="list-state list-state--error" role="alert">
        <span className="list-state__symbol" aria-hidden="true">!</span>
        <h3>No pudimos cargar el inventario</h3>
        <p>{error}</p>
        <button className="button button--outline" type="button" onClick={onRetry}>Reintentar</button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="list-state">
        <span className="list-state__symbol list-state__symbol--empty" aria-hidden="true">
          {isLowStockView ? '✓' : '＋'}
        </span>
        <h3>{isLowStockView ? 'Todo bajo control' : 'Todavía no hay productos'}</h3>
        <p>
          {isLowStockView
            ? 'No hay productos por debajo de su stock mínimo.'
            : 'Agregá tu primer producto para empezar a gestionar el inventario.'}
        </p>
      </div>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product._id ?? product.id} product={product} onUpdated={onUpdated} />
      ))}
    </div>
  );
}
