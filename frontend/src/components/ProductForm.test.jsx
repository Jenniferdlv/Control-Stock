import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import ProductForm from './ProductForm.jsx';
import { createProduct } from '../services/api.js';

vi.mock('../services/api.js', () => ({
  createProduct: vi.fn(),
}));

describe('Formulario de producto', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('no envía el formulario cuando el nombre está vacío y muestra validación', async () => {
    render(<ProductForm onCreated={vi.fn()} />);

    fireEvent.change(screen.getByLabelText('Precio'), { target: { value: '0' } });
    fireEvent.change(screen.getByLabelText('Stock inicial'), { target: { value: '0' } });
    fireEvent.change(screen.getByLabelText('Stock mínimo'), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar producto' }));

    expect(await screen.findByText('Ingresá el nombre del producto.')).toBeInTheDocument();
    expect(createProduct).not.toHaveBeenCalled();
  });

  it('crea el producto con valores normalizados y avisa al completar', async () => {
    const onCreated = vi.fn();
    createProduct.mockResolvedValue({ _id: 'p-1' });
    render(<ProductForm onCreated={onCreated} />);

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: '  Remera  ' } });
    fireEvent.change(screen.getByLabelText('Precio'), { target: { value: '12.5' } });
    fireEvent.change(screen.getByLabelText('Stock inicial'), { target: { value: '8' } });
    fireEvent.change(screen.getByLabelText('Stock mínimo'), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar producto' }));

    await waitFor(() => {
      expect(createProduct).toHaveBeenCalledWith({
        name: 'Remera',
        price: 12.5,
        stock: 8,
        minStock: 3,
      });
    });
    expect(await screen.findByText('Producto creado y agregado al inventario.')).toBeInTheDocument();
    expect(onCreated).toHaveBeenCalledOnce();
  });
});
