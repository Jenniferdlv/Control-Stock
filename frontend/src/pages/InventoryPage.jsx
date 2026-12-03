import { useState } from 'react';
import HealthStatus from '../components/HealthStatus.jsx';
import ProductForm from '../components/ProductForm.jsx';
import ProductList from '../components/ProductList.jsx';
import ProductTabs from '../components/ProductTabs.jsx';
import useHealth from '../hooks/useHealth.js';
import useProducts from '../hooks/useProducts.js';

export default function InventoryPage() {
  const [view, setView] = useState('all');
  const { products, status, error, reload } = useProducts(view);
  const health = useHealth();

  function handleCreated() {
    setView('all');
    reload();
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Control de stock, inicio">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 10.5 16 5l11 5.5v11L16 27 5 21.5v-11Z" />
              <path d="m5.5 10.8 10.5 5.3 10.5-5.3M16 16.2V27M10.5 8l11 5.5" />
            </svg>
          </span>
          <span>Control<span className="brand__light">Stock</span></span>
        </a>
        <HealthStatus status={health.status} onRetry={health.refresh} />
      </header>

      <section className="page-intro">
        <div>
          <p className="eyebrow">Panel de gestión</p>
          <h1>Tu inventario, al día.</h1>
          <p className="page-intro__description">
            Consultá existencias y mantené el stock actualizado desde un solo lugar.
          </p>
        </div>
        <div className="page-intro__decoration" aria-hidden="true">
          <span className="decoration-box decoration-box--one" />
          <span className="decoration-box decoration-box--two" />
          <span className="decoration-box decoration-box--three" />
        </div>
      </section>

      <div className="workspace">
        <aside className="workspace__sidebar">
          <ProductForm onCreated={handleCreated} />
        </aside>

        <section className="workspace__inventory" aria-labelledby="inventory-heading">
          <div className="inventory-heading">
            <div>
              <p className="eyebrow">Seguimiento</p>
              <h2 id="inventory-heading">Inventario</h2>
            </div>
            {status === 'success' && (
              <button
                className="refresh-button"
                type="button"
                onClick={reload}
                aria-label="Actualizar listado"
                title="Actualizar listado"
              >
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M16.2 8A6.4 6.4 0 0 0 5 5.1L3.7 6.4M3.7 6.4V3.8M3.7 6.4h2.6M3.8 12a6.4 6.4 0 0 0 11.2 2.9l1.3-1.3m0 0v2.6m0-2.6h-2.6" />
                </svg>
              </button>
            )}
          </div>

          <ProductTabs activeView={view} onChange={setView} />
          <div
            id="product-list-panel"
            role="tabpanel"
            aria-labelledby={`tab-${view}`}
          >
            <ProductList
              products={products}
              status={status}
              error={error}
              view={view}
              onRetry={reload}
              onUpdated={reload}
            />
          </div>
        </section>
      </div>

      <footer className="page-footer">
        <span>Control de stock</span>
        <span>Gestión simple, inventario claro.</span>
      </footer>
    </main>
  );
}
