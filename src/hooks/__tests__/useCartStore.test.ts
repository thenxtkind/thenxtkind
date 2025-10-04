import { renderHook, act } from '@testing-library/react';
import { useCartStore } from '../useCartStore';
import { currentCart } from '@wix/ecom';

// Mock the Wix client
const mockWixClient = {
  auth: {
    loggedIn: jest.fn(),
  },
  currentCart: {
    getCurrentCart: jest.fn(),
    addToCurrentCart: jest.fn(),
    removeLineItemsFromCurrentCart: jest.fn(),
  },
};

// Mock environment variable
const originalEnv = process.env;
beforeAll(() => {
  process.env = {
    ...originalEnv,
    NEXT_PUBLIC_WIX_APP_ID: 'test-app-id',
  };
});

afterAll(() => {
  process.env = originalEnv;
});

describe('useCartStore', () => {
  beforeEach(() => {
    // Clear all mocks
    jest.clearAllMocks();
    
    // Reset the store to initial state
    useCartStore.getState().cart = null;
    useCartStore.getState().isLoading = true;
    useCartStore.getState().counter = 0;
    useCartStore.getState().error = null;
  });

  describe('getCart', () => {
    it('should set empty cart when user is not logged in', async () => {
      mockWixClient.auth.loggedIn.mockReturnValue(false);

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.getCart(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any);
      });

      expect(result.current.cart).toBeNull();
      expect(result.current.isLoading).toBe(false);
      expect(result.current.counter).toBe(0);
      expect(result.current.error).toBeNull();
    });

    it('should load cart when user is logged in', async () => {
      const mockCart: currentCart.Cart = {
        _id: 'cart-123',
        lineItems: [
          {
            _id: 'item-1',
            quantity: 2,
            catalogReference: {
              appId: 'test-app-id',
              catalogItemId: 'product-1',
            },
            price: {
              amount: '29.99',
            },
          },
        ],
      };

      mockWixClient.auth.loggedIn.mockReturnValue(true);
      mockWixClient.currentCart.getCurrentCart.mockResolvedValue(mockCart);

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.getCart(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any);
      });

      expect(result.current.cart).toEqual(mockCart);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.counter).toBe(1);
      expect(result.current.error).toBeNull();
    });

    it('should handle cart not found error gracefully', async () => {
      mockWixClient.auth.loggedIn.mockReturnValue(true);
      mockWixClient.currentCart.getCurrentCart.mockRejectedValue(
        new Error('OWNED_CART_NOT_FOUND')
      );

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.getCart(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any);
      });

      expect(result.current.cart).toBeNull();
      expect(result.current.isLoading).toBe(false);
      expect(result.current.counter).toBe(0);
      expect(result.current.error).toBeNull();
    });

    it('should handle other errors', async () => {
      mockWixClient.auth.loggedIn.mockReturnValue(true);
      mockWixClient.currentCart.getCurrentCart.mockRejectedValue(
        new Error('Network error')
      );

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.getCart(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any);
      });

      expect(result.current.cart).toBeNull();
      expect(result.current.isLoading).toBe(false);
      expect(result.current.counter).toBe(0);
      expect(result.current.error).toBe('Failed to load cart. Please try again.');
    });
  });

  describe('addItem', () => {
    it('should add item to cart successfully', async () => {
      const mockCart: currentCart.Cart = {
        _id: 'cart-123',
        lineItems: [
          {
            _id: 'item-1',
            quantity: 1,
            catalogReference: {
              appId: 'test-app-id',
              catalogItemId: 'product-1',
            },
            price: {
              amount: '29.99',
            },
          },
        ],
      };

      mockWixClient.currentCart.addToCurrentCart.mockResolvedValue({
        cart: mockCart,
      });

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.addItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'product-1', '', 1);
      });

      expect(mockWixClient.currentCart.addToCurrentCart).toHaveBeenCalledWith({
        lineItems: [
          {
            catalogReference: {
              appId: 'test-app-id',
              catalogItemId: 'product-1',
            },
            quantity: 1,
          },
        ],
      });
      expect(result.current.cart).toEqual(mockCart);
      expect(result.current.counter).toBe(1);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('should add item with variant successfully', async () => {
      const mockCart: currentCart.Cart = {
        _id: 'cart-123',
        lineItems: [
          {
            _id: 'item-1',
            quantity: 1,
            catalogReference: {
              appId: 'test-app-id',
              catalogItemId: 'product-1',
              options: {
                variantId: 'variant-1',
              },
            },
            price: {
              amount: '29.99',
            },
          },
        ],
      };

      mockWixClient.currentCart.addToCurrentCart.mockResolvedValue({
        cart: mockCart,
      });

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.addItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'product-1', 'variant-1', 2);
      });

      expect(mockWixClient.currentCart.addToCurrentCart).toHaveBeenCalledWith({
        lineItems: [
          {
            catalogReference: {
              appId: 'test-app-id',
              catalogItemId: 'product-1',
              options: { variantId: 'variant-1' },
            },
            quantity: 2,
          },
        ],
      });
      expect(result.current.cart).toEqual(mockCart);
      expect(result.current.counter).toBe(1);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('should handle missing product ID', async () => {
      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.addItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, '', '', 1);
      });

      expect(result.current.error).toBe('Failed to add item to cart. Please try again.');
      expect(result.current.isLoading).toBe(false);
      expect(mockWixClient.currentCart.addToCurrentCart).not.toHaveBeenCalled();
    });

    it('should handle invalid quantity', async () => {
      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.addItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'product-1', '', 0);
      });

      expect(result.current.error).toBe('Failed to add item to cart. Please try again.');
      expect(result.current.isLoading).toBe(false);
      expect(mockWixClient.currentCart.addToCurrentCart).not.toHaveBeenCalled();
    });

    it('should handle API errors', async () => {
      mockWixClient.currentCart.addToCurrentCart.mockRejectedValue(
        new Error('API error')
      );

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.addItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'product-1', '', 1);
      });

      expect(result.current.error).toBe('Failed to add item to cart. Please try again.');
      expect(result.current.isLoading).toBe(false);
    });
  });

  describe('removeItem', () => {
    it('should remove item from cart successfully', async () => {
      const mockCart: currentCart.Cart = {
        _id: 'cart-123',
        lineItems: [        ],
      };

      mockWixClient.currentCart.removeLineItemsFromCurrentCart.mockResolvedValue({
        cart: mockCart,
      });

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.removeItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'item-1');
      });

      expect(mockWixClient.currentCart.removeLineItemsFromCurrentCart).toHaveBeenCalledWith(['item-1']);
      expect(result.current.cart).toEqual(mockCart);
      expect(result.current.counter).toBe(0);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('should handle missing item ID', async () => {
      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.removeItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, '');
      });

      expect(result.current.error).toBe('Failed to remove item from cart. Please try again.');
      expect(result.current.isLoading).toBe(false);
      expect(mockWixClient.currentCart.removeLineItemsFromCurrentCart).not.toHaveBeenCalled();
    });

    it('should handle API errors', async () => {
      mockWixClient.currentCart.removeLineItemsFromCurrentCart.mockRejectedValue(
        new Error('API error')
      );

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.removeItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'item-1');
      });

      expect(result.current.error).toBe('Failed to remove item from cart. Please try again.');
      expect(result.current.isLoading).toBe(false);
    });
  });

  describe('updateQuantity', () => {
    const mockCartWithItem: currentCart.Cart = {
      _id: 'cart-123',
      lineItems: [
        {
          _id: 'item-1',
          quantity: 2,
          catalogReference: {
            appId: 'test-app-id',
            catalogItemId: 'product-1',
            options: {
              variantId: 'variant-1',
            },
          },
          price: {
            amount: '29.99',
          },
        },
      ],
    };

    beforeEach(() => {
      useCartStore.setState({ cart: mockCartWithItem });
    });

    it('should update item quantity successfully', async () => {
      const updatedCart: currentCart.Cart = {
        _id: 'cart-123',
        lineItems: [
          {
            _id: 'item-2',
            quantity: 3,
            catalogReference: {
              appId: 'test-app-id',
              catalogItemId: 'product-1',
              options: {
                variantId: 'variant-1',
              },
            },
            price: {
              amount: '29.99',
            },
          },
        ],
      };

      mockWixClient.currentCart.removeLineItemsFromCurrentCart.mockResolvedValue({
        cart: { ...mockCartWithItem, lineItems: [] },
      });
      mockWixClient.currentCart.addToCurrentCart.mockResolvedValue({
        cart: updatedCart,
      });

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.updateQuantity(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'item-1', 3);
      });

      expect(mockWixClient.currentCart.removeLineItemsFromCurrentCart).toHaveBeenCalledWith(['item-1']);
      expect(mockWixClient.currentCart.addToCurrentCart).toHaveBeenCalledWith({
        lineItems: [
          {
            catalogReference: {
              appId: 'test-app-id',
              catalogItemId: 'product-1',
              options: { variantId: 'variant-1' },
            },
            quantity: 3,
          },
        ],
      });
      expect(result.current.cart).toEqual(updatedCart);
      expect(result.current.counter).toBe(1);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('should handle missing item ID', async () => {
      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.updateQuantity(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, '', 2);
      });

      expect(result.current.error).toBe('Failed to update item quantity. Please try again.');
      expect(result.current.isLoading).toBe(false);
      expect(mockWixClient.currentCart.removeLineItemsFromCurrentCart).not.toHaveBeenCalled();
    });

    it('should handle invalid quantity', async () => {
      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.updateQuantity(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'item-1', 0);
      });

      expect(result.current.error).toBe('Failed to update item quantity. Please try again.');
      expect(result.current.isLoading).toBe(false);
      expect(mockWixClient.currentCart.removeLineItemsFromCurrentCart).not.toHaveBeenCalled();
    });

    it('should handle item not found in cart', async () => {
      useCartStore.setState({ cart: { ...mockCartWithItem, lineItems: [] } });

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.updateQuantity(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'item-1', 2);
      });

      expect(result.current.error).toBe('Failed to update item quantity. Please try again.');
      expect(result.current.isLoading).toBe(false);
      expect(mockWixClient.currentCart.removeLineItemsFromCurrentCart).not.toHaveBeenCalled();
    });

    it('should handle API errors during removal', async () => {
      mockWixClient.currentCart.removeLineItemsFromCurrentCart.mockRejectedValue(
        new Error('API error')
      );

      const { result } = renderHook(() => useCartStore());

      await act(async () => {
        await result.current.updateQuantity(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'item-1', 3);
      });

      expect(result.current.error).toBe('Failed to update item quantity. Please try again.');
      expect(result.current.isLoading).toBe(false);
    });
  });

  describe('clearError', () => {
    it('should clear error state', () => {
      useCartStore.setState({ error: 'Some error' });

      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.clearError();
      });

      expect(result.current.error).toBeNull();
    });
  });

  describe('loading states', () => {
    it('should set loading state during operations', async () => {
      mockWixClient.currentCart.addToCurrentCart.mockImplementation(
        () => new Promise(resolve => setTimeout(resolve, 100))
      );

      const { result } = renderHook(() => useCartStore());

      act(() => {
        result.current.addItem(// eslint-disable-next-line @typescript-eslint/no-explicit-any
mockWixClient as any, 'product-1', '', 1);
      });

      expect(result.current.isLoading).toBe(true);

      await act(async () => {
        await new Promise(resolve => setTimeout(resolve, 150));
      });

      expect(result.current.isLoading).toBe(false);
    });
  });
});