import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Add from '../Add';
import { useCartStore } from '@/hooks/useCartStore';
import { useWixClient } from '@/hooks/useWixClientContext';
import { useNotification } from '@/context/NotificationContext';

// Mock the hooks
jest.mock('@/hooks/useCartStore', () => ({
  useCartStore: jest.fn(),
}));
jest.mock('@/hooks/useWixClientContext', () => ({
  useWixClient: jest.fn(),
}));
jest.mock('@/context/NotificationContext', () => ({
  useNotification: jest.fn(),
}));

const mockWixClient = {
  currentCart: {
    addToCurrentCart: jest.fn(),
  },
};

const mockCartStore = {
  addItem: jest.fn(),
};

const mockNotification = {
  addNotification: jest.fn(),
};

const mockWixClientContext = {
  wixClient: mockWixClient,
};

describe('Add Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useCartStore as unknown as jest.Mock).mockReturnValue(mockCartStore);
    (useWixClient as jest.Mock).mockReturnValue(mockWixClientContext);
    (useNotification as jest.Mock).mockReturnValue(mockNotification);
  });

  describe('Initial Render', () => {
    it('should render with default quantity of 1', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      expect(screen.getByDisplayValue('1')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Add to Cart' })).toBeInTheDocument();
    });

    it('should display stock information', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={5} />);

      expect(screen.getByText('5 available')).toBeInTheDocument();
    });

    it('should show out of stock when stock is 0', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={0} />);

      expect(screen.getByText('Out of Stock')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Out of Stock' })).toBeDisabled();
    });
  });

  describe('Quantity Controls', () => {
    it('should increase quantity when plus button is clicked', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      const plusButton = screen.getByRole('button', { name: 'Increase quantity' });
      await user.click(plusButton);

      expect(screen.getByDisplayValue('2')).toBeInTheDocument();
    });

    it('should decrease quantity when minus button is clicked', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      // First increase to 2
      const plusButton = screen.getByRole('button', { name: 'Increase quantity' });
      await user.click(plusButton);

      // Then decrease back to 1
      const minusButton = screen.getByRole('button', { name: 'Decrease quantity' });
      await user.click(minusButton);

      expect(screen.getByDisplayValue('1')).toBeInTheDocument();
    });

    it('should not decrease quantity below 1', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      const minusButton = screen.getByRole('button', { name: 'Decrease quantity' });
      await user.click(minusButton);

      expect(screen.getByDisplayValue('1')).toBeInTheDocument();
    });

    it('should not increase quantity above stock number', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={3} />);

      const plusButton = screen.getByRole('button', { name: 'Increase quantity' });
      
      // Click plus button 3 times to reach stock limit
      await user.click(plusButton);
      await user.click(plusButton);
      await user.click(plusButton);

      expect(screen.getByDisplayValue('3')).toBeInTheDocument();
      
      // Try to click again - should not increase
      await user.click(plusButton);
      expect(screen.getByDisplayValue('3')).toBeInTheDocument();
    });

    it('should allow manual quantity input', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      const quantityInput = screen.getByDisplayValue('1');
      await user.clear(quantityInput);
      await user.type(quantityInput, '5');

      expect(screen.getByDisplayValue('5')).toBeInTheDocument();
    });

    it('should validate manual input against stock limit', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={3} />);

      const quantityInput = screen.getByDisplayValue('1');
      await user.clear(quantityInput);
      await user.type(quantityInput, '5');

      // Should be limited to stock number
      expect(screen.getByDisplayValue('3')).toBeInTheDocument();
    });
  });

  describe('Add to Cart Functionality', () => {
    it('should add item to cart with correct parameters', async () => {
      const user = userEvent.setup();
      mockCartStore.addItem.mockResolvedValue(undefined);

      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      expect(mockCartStore.addItem).toHaveBeenCalledWith(
        mockWixClient,
        'product-1',
        'variant-1',
        1
      );
    });

    it('should add item with custom quantity', async () => {
      const user = userEvent.setup();
      mockCartStore.addItem.mockResolvedValue(undefined);

      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      // Set quantity to 3
      const plusButton = screen.getByRole('button', { name: 'Increase quantity' });
      await user.click(plusButton);
      await user.click(plusButton);

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      expect(mockCartStore.addItem).toHaveBeenCalledWith(
        mockWixClient,
        'product-1',
        'variant-1',
        3
      );
    });

    it('should show success notification on successful add', async () => {
      const user = userEvent.setup();
      mockCartStore.addItem.mockResolvedValue(undefined);

      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      await waitFor(() => {
        expect(mockNotification.addNotification).toHaveBeenCalledWith(
          'Product added to cart successfully!'
        );
      });
    });

    it('should reset quantity to 1 after successful add', async () => {
      const user = userEvent.setup();
      mockCartStore.addItem.mockResolvedValue(undefined);

      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      // Set quantity to 3
      const plusButton = screen.getByRole('button', { name: 'Increase quantity' });
      await user.click(plusButton);
      await user.click(plusButton);

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      await waitFor(() => {
        expect(screen.getByDisplayValue('1')).toBeInTheDocument();
      });
    });

    it('should show error notification on failed add', async () => {
      const user = userEvent.setup();
      mockCartStore.addItem.mockRejectedValue(new Error('Add failed'));

      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      await waitFor(() => {
        expect(mockNotification.addNotification).toHaveBeenCalledWith(
          'Failed to add product to cart',
          'error'
        );
      });
    });

    it('should not add to cart when quantity is 0', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      // Set quantity to 0
      const quantityInput = screen.getByDisplayValue('1');
      await user.clear(quantityInput);
      await user.type(quantityInput, '0');

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      expect(mockCartStore.addItem).not.toHaveBeenCalled();
      expect(mockNotification.addNotification).toHaveBeenCalledWith(
        'Please select a valid quantity',
        'error'
      );
    });

    it('should not add to cart when quantity exceeds stock', async () => {
      const user = userEvent.setup();
      render(<Add productId="product-1" variantId="variant-1" stockNumber={5} />);

      // Set quantity to 6 (exceeds stock of 5)
      const quantityInput = screen.getByDisplayValue('1');
      await user.clear(quantityInput);
      await user.type(quantityInput, '6');

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      expect(mockCartStore.addItem).toHaveBeenCalledWith(
        mockWixClient,
        'product-1',
        'variant-1',
        5
      );
    });
  });

  describe('Component without Variant', () => {
    it('should work without variant ID', async () => {
      const user = userEvent.setup();
      mockCartStore.addItem.mockResolvedValue(undefined);

      render(<Add productId="product-1" variantId="" stockNumber={10} />);

      const addButton = screen.getByRole('button', { name: 'Add to Cart' });
      await user.click(addButton);

      expect(mockCartStore.addItem).toHaveBeenCalledWith(
        mockWixClient,
        'product-1',
        '',
        1
      );
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels for quantity controls', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      expect(screen.getByLabelText('Decrease quantity')).toBeInTheDocument();
      expect(screen.getByLabelText('Increase quantity')).toBeInTheDocument();
    });

    it('should have proper button states', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={0} />);

      const addButton = screen.getByRole('button', { name: 'Out of Stock' });
      expect(addButton).toBeDisabled();
    });

    it('should have proper input attributes', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={10} />);

      const quantityInput = screen.getByDisplayValue('1');
      expect(quantityInput).toHaveAttribute('type', 'number');
      expect(quantityInput).toHaveAttribute('min', '1');
      expect(quantityInput).toHaveAttribute('max', '10');
    });
  });

  describe('Edge Cases', () => {
    it('should handle very large stock numbers', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={999999} />);

      expect(screen.getByText('999999 in stock')).toBeInTheDocument();
    });

    it('should handle single item stock', () => {
      render(<Add productId="product-1" variantId="variant-1" stockNumber={1} />);

      expect(screen.getByText('1 in stock')).toBeInTheDocument();
      
      const plusButton = screen.getByRole('button', { name: 'Increase quantity' });
      expect(plusButton).toBeDisabled();
    });
  });
});
