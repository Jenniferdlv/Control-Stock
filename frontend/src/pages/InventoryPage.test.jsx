import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import InventoryPage from './InventoryPage.jsx';
import { createProduct, getHealth, getLowStockProducts, getProducts } from '../services/api.js';

vi.mock('../services/api.js', () => ({
  createProduct: vi.fn(),
  getHealth: vi.fn(),
  getLowStockProducts: vi.fn(),
  getProducts: vi.fn(),
  restockProduct: vi.fn(),
  sellProduct: vi.fn(),
}));

const product = {
  _id: 'product-1',
  name: 'Remera',
  price: 1500,
  stock: 1,
  minStock: 4,
};

describe('Pantalla de inventario', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getHealth.mockResolvedValue({ ok: true, db: 'connected' });
    getProducts.mockResolvedValue([product]);
    getLowStockProducts.mockResolvedValue([{ ...product, deficit: 3 }]);
  });

  it('muestra el estado de salud y carga productos con alerta de stock bajo', async () => {
    render(<InventoryPage />);

    expect(await screen.findByText('Remera')).toBeInTheDocument();
    expect(screen.getByText('Bajo mínimo')).toBeInTheDocument();
    expect(screen.getByText('Sistema operativo · Base de datos conectada')).toBeInTheDocument();
    expect(getProducts).toHaveBeenCalledOnce();
  });

  it('consulta el endpoint dedicado y muestra el déficit en la vista de stock bajo', async () => {
    render(<InventoryPage />);
    await screen.findByText('Remera');
    fireEvent.click(screen.getByRole('tab', { name: 'Stock bajo' }));

    await waitFor(() => expect(getLowStockProducts).toHaveBeenCalledOnce());
    expect(await screen.findByText('3', { selector: '.product-card__deficit dd' })).toBeInTheDocument();
  });

  it('vuelve al listado general y lo actualiza después de crear desde la vista de stock bajo', async () => {
    createProduct.mockResolvedValue({ _id: 'product-2' });
    render(<InventoryPage />);
    await screen.findByText('Remera');
    fireEvent.click(screen.getByRole('tab', { name: 'Stock bajo' }));
    await waitFor(() => expect(getLowStockProducts).toHaveBeenCalledOnce());

    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Pantalón' } });
    fireEvent.change(screen.getByLabelText('Precio'), { target: { value: '20' } });
    fireEvent.change(screen.getByLabelText('Stock inicial'), { target: { value: '5' } });
    fireEvent.change(screen.getByLabelText('Stock mínimo'), { target: { value: '2' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar producto' }));

    expect(await screen.findByText('Producto creado y agregado al inventario.')).toBeInTheDocument();
    await waitFor(() => expect(getProducts).toHaveBeenCalledTimes(2));
  });

  it('muestra un estado vacío cuando la API no devuelve productos', async () => {
    getProducts.mockResolvedValue([]);
    render(<InventoryPage />);

    expect(await screen.findByText('Todavía no hay productos')).toBeInTheDocument();
    expect(screen.getByText('Agregá tu primer producto para empezar a gestionar el inventario.')).toBeInTheDocument();
  });
});
