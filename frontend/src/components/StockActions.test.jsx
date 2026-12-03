import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import StockActions from './StockActions.jsx';
import { ApiError, sellProduct } from '../services/api.js';

vi.mock('../services/api.js', () => ({
  ApiError: class ApiError extends Error {
    constructor(message, status, details = []) {
      super(message);
      this.status = status;
      this.details = details;
    }
  },
  restockProduct: vi.fn(),
  sellProduct: vi.fn(),
}));

const product = { _id: 'product-1', name: 'Remera', stock: 4, minStock: 2 };

describe('Acciones de stock', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('muestra las unidades disponibles cuando una venta responde 409', async () => {
    sellProduct.mockRejectedValue(
      new ApiError('Stock insuficiente para realizar la venta.', 409, [{ availableStock: 4 }]),
    );
    render(<StockActions product={product} onUpdated={vi.fn()} />);

    fireEvent.change(screen.getByRole('spinbutton', { name: 'Cantidad para Remera' }), {
      target: { value: '7' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Vender' }));

    expect(await screen.findByText('Stock insuficiente: hay 4 unidades disponibles.')).toBeInTheDocument();
    expect(sellProduct).toHaveBeenCalledWith('product-1', 7);
  });

  it('rechaza cantidades que no son enteros positivos antes de llamar a la API', async () => {
    const onUpdated = vi.fn();
    render(<StockActions product={product} onUpdated={onUpdated} />);

    fireEvent.change(screen.getByRole('spinbutton', { name: 'Cantidad para Remera' }), {
      target: { value: '0' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Reponer' }));

    expect(await screen.findByText('La cantidad debe ser un entero mayor que 0.')).toBeInTheDocument();
    expect(sellProduct).not.toHaveBeenCalled();
    expect(onUpdated).not.toHaveBeenCalled();
  });

  it('actualiza el listado cuando la reposición se completa', async () => {
    const onUpdated = vi.fn();
    const { restockProduct } = await import('../services/api.js');
    restockProduct.mockResolvedValue({ ...product, stock: 6 });
    render(<StockActions product={product} onUpdated={onUpdated} />);

    fireEvent.change(screen.getByRole('spinbutton', { name: 'Cantidad para Remera' }), {
      target: { value: '2' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Reponer' }));

    await waitFor(() => expect(onUpdated).toHaveBeenCalledOnce());
    expect(screen.getByText('Reposición registrada: 2 unidades.')).toBeInTheDocument();
  });
});
