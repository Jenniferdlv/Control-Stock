import { useId, useState } from 'react';
import { restockProduct, sellProduct } from '../services/api.js';

export default function StockActions({ product, onUpdated }) {
  const quantityId = useId();
  const [quantity, setQuantity] = useState('');
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('error');
  const [isSaving, setIsSaving] = useState(false);

  async function submitAction(action) {
    const parsedQuantity = Number(quantity);
    if (!quantity.trim() || !Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
      setMessage('La cantidad debe ser un entero mayor que 0.');
      setMessageType('error');
      return;
    }

    setIsSaving(true);
    setMessage('');
    try {
      if (action === 'sell') {
        await sellProduct(product._id, parsedQuantity);
        setMessage(`Venta registrada: ${parsedQuantity} ${parsedQuantity === 1 ? 'unidad' : 'unidades'}.`);
      } else {
        await restockProduct(product._id, parsedQuantity);
        setMessage(`Reposición registrada: ${parsedQuantity} ${parsedQuantity === 1 ? 'unidad' : 'unidades'}.`);
      }
      setMessageType('success');
      setQuantity('');
      onUpdated();
    } catch (error) {
      const conflict = error.details.find((detail) => Number.isInteger(detail.availableStock));
      setMessage(
        error.status === 409 && conflict
          ? `Stock insuficiente: hay ${conflict.availableStock} ${conflict.availableStock === 1 ? 'unidad' : 'unidades'} disponibles.`
          : error.message,
      );
      setMessageType('error');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="stock-actions">
      <label className="stock-actions__label" htmlFor={quantityId}>Cantidad</label>
      <div className="stock-actions__controls">
        <input
          id={quantityId}
          type="number"
          min="1"
          step="1"
          inputMode="numeric"
          placeholder="Unidades"
          value={quantity}
          onChange={(event) => {
            setQuantity(event.target.value);
            setMessage('');
          }}
          aria-label={`Cantidad para ${product.name}`}
        />
        <button
          className="button button--subtle"
          type="button"
          disabled={isSaving}
          onClick={() => submitAction('sell')}
        >
          Vender
        </button>
        <button
          className="button button--outline"
          type="button"
          disabled={isSaving}
          onClick={() => submitAction('restock')}
        >
          Reponer
        </button>
      </div>
      {message && (
        <p className={`stock-actions__message stock-actions__message--${messageType}`} role="status">
          {message}
        </p>
      )}
    </div>
  );
}
