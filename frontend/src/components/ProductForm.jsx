import { useState } from 'react';
import { createProduct } from '../services/api.js';

const initialValues = {
  name: '',
  price: '',
  stock: '',
  minStock: '',
};

function validate(values) {
  const errors = {};
  const price = values.price.trim();
  const stock = values.stock.trim();
  const minStock = values.minStock.trim();

  if (!values.name.trim()) {
    errors.name = 'Ingresá el nombre del producto.';
  }
  if (!price || !Number.isFinite(Number(price)) || Number(price) < 0) {
    errors.price = 'El precio debe ser un número mayor o igual a 0.';
  }
  if (!stock || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
    errors.stock = 'Ingresá un entero mayor o igual a 0.';
  }
  if (!minStock || !Number.isInteger(Number(minStock)) || Number(minStock) < 0) {
    errors.minStock = 'Ingresá un entero mayor o igual a 0.';
  }

  return errors;
}

export default function ProductForm({ onCreated }) {
  const [values, setValues] = useState(initialValues);
  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: '' }));
    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    const errors = validate(values);
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await createProduct({
        name: values.name.trim(),
        price: Number(values.price),
        stock: Number(values.stock),
        minStock: Number(values.minStock),
      });
      setValues(initialValues);
      setFieldErrors({});
      setMessage('Producto creado y agregado al inventario.');
      onCreated();
    } catch (error) {
      const serverErrors = {};
      error.details.forEach((detail) => {
        if (detail.field && Object.hasOwn(initialValues, detail.field)) {
          serverErrors[detail.field] = detail.message;
        }
      });
      setFieldErrors(serverErrors);
      setMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="panel product-form-panel" aria-labelledby="create-product-heading">
      <div className="panel__heading">
        <div>
          <p className="eyebrow">Inventario</p>
          <h2 id="create-product-heading">Agregar producto</h2>
        </div>
        <span className="panel__icon" aria-hidden="true">+</span>
      </div>

      <form className="product-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="product-name">Nombre</label>
          <input
            id="product-name"
            name="name"
            type="text"
            autoComplete="off"
            placeholder="Ej. Remera básica"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'product-name-error' : undefined}
          />
          {fieldErrors.name && <span className="field__error" id="product-name-error">{fieldErrors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="product-price">Precio</label>
          <input
            id="product-price"
            name="price"
            type="number"
            min="0"
            step="any"
            placeholder="0"
            value={values.price}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.price)}
            aria-describedby={fieldErrors.price ? 'product-price-error' : undefined}
          />
          {fieldErrors.price && <span className="field__error" id="product-price-error">{fieldErrors.price}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="product-stock">Stock inicial</label>
            <input
              id="product-stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={values.stock}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.stock)}
              aria-describedby={fieldErrors.stock ? 'product-stock-error' : undefined}
            />
            {fieldErrors.stock && <span className="field__error" id="product-stock-error">{fieldErrors.stock}</span>}
          </div>
          <div className="field">
            <label htmlFor="product-min-stock">Stock mínimo</label>
            <input
              id="product-min-stock"
              name="minStock"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              value={values.minStock}
              onChange={handleChange}
              aria-invalid={Boolean(fieldErrors.minStock)}
              aria-describedby={fieldErrors.minStock ? 'product-min-stock-error' : undefined}
            />
            {fieldErrors.minStock && <span className="field__error" id="product-min-stock-error">{fieldErrors.minStock}</span>}
          </div>
        </div>

        {message && (
          <p className={`form-message ${message.startsWith('Producto creado') ? 'form-message--success' : 'form-message--error'}`} role="status">
            {message}
          </p>
        )}

        <button className="button button--primary button--full" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando…' : 'Guardar producto'}
        </button>
      </form>
    </section>
  );
}
