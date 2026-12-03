const tabs = [
  { id: 'all', label: 'Todos los productos' },
  { id: 'low-stock', label: 'Stock bajo' },
];

export default function ProductTabs({ activeView, onChange }) {
  return (
    <div className="product-tabs" role="tablist" aria-label="Filtrar productos">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`product-tabs__tab${activeView === tab.id ? ' product-tabs__tab--active' : ''}`}
          id={`tab-${tab.id}`}
          type="button"
          role="tab"
          aria-selected={activeView === tab.id}
          aria-controls="product-list-panel"
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
