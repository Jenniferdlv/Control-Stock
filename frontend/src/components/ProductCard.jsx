import StockActions from './StockActions.jsx';

const numberFormatter = new Intl.NumberFormat('es-AR', {
  maximumFractionDigits: 2,
});

export default function ProductCard({ product, onUpdated }) {
  const isLowStock = product.stock < product.minStock;
  const deficit = product.deficit ?? product.minStock - product.stock;
  const productId = product._id ?? product.id;

  return (
    <article className={`product-card${isLowStock ? ' product-card--low' : ''}`}>
      <div className="product-card__details">
        <div className="product-card__title-row">
          <h3>{product.name}</h3>
          {isLowStock && (
            <span className="stock-warning">
              <span aria-hidden="true">!</span>
              Bajo mínimo
            </span>
          )}
        </div>
        <p className="product-card__price">Precio <strong>$ {numberFormatter.format(product.price)}</strong></p>
        <dl className="product-card__numbers">
          <div>
            <dt>Stock actual</dt>
            <dd className={isLowStock ? 'product-card__stock--low' : ''}>{product.stock}</dd>
          </div>
          <div>
            <dt>Stock mínimo</dt>
            <dd>{product.minStock}</dd>
          </div>
          {isLowStock && (
            <div className="product-card__deficit">
              <dt>Faltante</dt>
              <dd>{deficit}</dd>
            </div>
          )}
        </dl>
      </div>
      <StockActions key={productId} product={{ ...product, _id: productId }} onUpdated={onUpdated} />
    </article>
  );
}
