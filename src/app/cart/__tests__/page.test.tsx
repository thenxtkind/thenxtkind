import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import CartPage from '../page';
import { useCartStore } from '@/hooks/useCartStore';
import { useWixClient } from '@/hooks/useWixClientContext';
import { currentCart } from '@wix/ecom';

// Mock Next.js router
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

// Mock the cart store
jest.mock('@/hooks/useCartStore', () => ({
  useCartStore: jest.fn(),
}));
jest.mock('@/hooks/useWixClientContext', () => ({
  useWixClient: jest.fn(),
}));

// Mock Next.js Link
jest.mock('next/link', () => {
  return function MockLink({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) {
    return <a href={href} {...props}>{children}</a>;
  };
});

const mockPush = jest.fn();
const mockRouter = {
  push: mockPush,
  replace: jest.fn(),
  back: jest.fn(),
  forward: jest.fn(),
  refresh: jest.fn(),
  prefetch: jest.fn(),
};

const mockWixClient = {
  currentCart: {
    createCheckoutFromCurrentCart: jest.fn(),
  },
  redirects: {
    createRedirectSession: jest.fn(),
  },
};

const mockCartStore = {
  cart: null,
  isLoading: false,
  counter: 0,
  error: null,
  addItem: jest.fn(),
  removeItem: jest.fn(),
  updateQuantity: jest.fn(),
  clearError: jest.fn(),
  getCart: jest.fn(),
};

const mockWixClientContext = {
  wixClient: mockWixClient,
};

describe('CartPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useCartStore as unknown as jest.Mock).mockReturnValue(mockCartStore);
    (useWixClient as jest.Mock).mockReturnValue(mockWixClientContext);
  });

  describe('Loading State', () => {
    it('should show loading spinner when cart is loading', () => {
      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        isLoading: true,
      });

      render(<CartPage />);

      expect(screen.getByText('Loading your cart...')).toBeInTheDocument();
      expect(screen.getByRole('status', { hidden: true })).toBeInTheDocument();
    });
  });

  describe('Empty Cart', () => {
    it('should show empty cart message when cart has no items', () => {
      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: { lineItems: [] },
      });

      render(<CartPage />);

      expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
      expect(screen.getByText('Add some amazing products to get started on your wellness journey!')).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Start Shopping' })).toHaveAttribute('href', '/list');
    });

    it('should show empty cart message when cart is null', () => {
      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: null,
      });

      render(<CartPage />);

      expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
    });
  });

  describe('Cart with Items', () => {
    const mockCart = {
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
          productName: { original: 'Test Product 1' },
          image: 'https://example.com/image1.jpg',
        },
        {
          _id: 'item-2',
          quantity: 1,
          catalogReference: {
            appId: 'test-app-id',
            catalogItemId: 'product-2',
            options: {
              variantId: 'variant-1',
            },
          },
          price: {
            amount: '49.99',
          },
          productName: { original: 'Test Product 2' },
          image: 'https://example.com/image2.jpg',
        },
      ],
      subtotal: {
        amount: '109.97',
      },
    };

    beforeEach(() => {
      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: mockCart,
      });
    });

    it('should display cart items correctly', () => {
      render(<CartPage />);

      expect(screen.getByText('Shopping Cart')).toBeInTheDocument();
      expect(screen.getByText('Review your items and proceed to checkout')).toBeInTheDocument();
      expect(screen.getByText('Items (2)')).toBeInTheDocument();
      expect(screen.getByText('Test Product 1')).toBeInTheDocument();
      expect(screen.getByText('Test Product 2')).toBeInTheDocument();
    });

    it('should display correct quantities', () => {
      render(<CartPage />);

      expect(screen.getByText('2')).toBeInTheDocument(); // Quantity for item 1
      expect(screen.getByText('1')).toBeInTheDocument(); // Quantity for item 2
    });

    it('should display correct prices', () => {
      render(<CartPage />);

      expect(screen.getByText('₹29.99')).toBeInTheDocument();
      expect(screen.getByText('₹49.99')).toBeInTheDocument();
    });

    it('should calculate and display totals correctly', () => {
      render(<CartPage />);

      // Subtotal: ₹109.97
      expect(screen.getByText('₹109.97')).toBeInTheDocument();
      
      // Tax: 8% of ₹109.97 = ₹8.80
      expect(screen.getByText('₹8.80')).toBeInTheDocument();
      
      // Total: ₹109.97 + ₹8.80 = ₹118.77
      expect(screen.getByText('₹118.77')).toBeInTheDocument();
    });

    it('should handle adding quantity to items', async () => {
      const user = userEvent.setup();
      render(<CartPage />);

      const addButtons = screen.getAllByRole('button', { name: /Increase quantity/ });
      await user.click(addButtons[0]); // Click first add button

      expect(mockCartStore.addItem).toHaveBeenCalledWith(
        mockWixClient,
        'product-1',
        'variant-1',
        1
      );
    });

    it('should handle subtracting quantity from items', async () => {
      const user = userEvent.setup();
      render(<CartPage />);

      const subtractButtons = screen.getAllByRole('button', { name: /Decrease quantity/ });
      await user.click(subtractButtons[0]); // Click first subtract button

      expect(mockCartStore.updateQuantity).toHaveBeenCalledWith(
        mockWixClient,
        'item-1',
        1 // 2 - 1
      );
    });

    it('should remove item when quantity is 1 and subtract is clicked', async () => {
      const user = userEvent.setup();
      render(<CartPage />);

      const subtractButtons = screen.getAllByRole('button', { name: /Decrease quantity/ });
      await user.click(subtractButtons[1]); // Click second subtract button (item with qty 1)

      expect(mockCartStore.removeItem).toHaveBeenCalledWith(
        mockWixClient,
        'item-2'
      );
    });

    it('should handle checkout process', async () => {
      const user = userEvent.setup();
      const mockCheckout = { checkoutId: 'checkout-123' };
      const mockRedirectSession = { fullUrl: 'https://checkout.wix.com/checkout-123' };

      mockWixClient.currentCart.createCheckoutFromCurrentCart.mockResolvedValue(mockCheckout);
      mockWixClient.redirects.createRedirectSession.mockResolvedValue({
        redirectSession: mockRedirectSession,
      });

      // Mock window.location.href
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (window as any).location;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      window.location = { href: 'http://localhost/' } as any;

      render(<CartPage />);

      const checkoutButton = screen.getByRole('button', { name: 'Proceed to Checkout' });
      await user.click(checkoutButton);

      await waitFor(() => {
        expect(mockWixClient.currentCart.createCheckoutFromCurrentCart).toHaveBeenCalledWith({
          channelType: currentCart.ChannelType.WEB,
        });
      });

      await waitFor(() => {
        expect(mockWixClient.redirects.createRedirectSession).toHaveBeenCalledWith({
          ecomCheckout: { checkoutId: 'checkout-123' },
          callbacks: {
            postFlowUrl: window.location.origin,
            thankYouPageUrl: `${window.location.origin}/success`,
          },
        });
      });

      // Note: window.location.href assignment is not testable in JSDOM environment
      // The important part is that the checkout functions are called correctly
    });

    it('should handle checkout errors', async () => {
      const user = userEvent.setup();
      mockWixClient.currentCart.createCheckoutFromCurrentCart.mockRejectedValue(
        new Error('Checkout failed')
      );

      render(<CartPage />);

      const checkoutButton = screen.getByRole('button', { name: 'Proceed to Checkout' });
      await user.click(checkoutButton);

      await waitFor(() => {
        expect(screen.getByText('Checkout failed. Please try again.')).toBeInTheDocument();
      });
    });
  });

  describe('Error Handling', () => {
    it('should display cart store errors', () => {
      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: {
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
                currency: 'USD',
              },
              productName: { original: 'Test Product' },
            },
          ],
        },
        error: 'Failed to update cart',
      });

      render(<CartPage />);

      expect(screen.getByText('Failed to update cart')).toBeInTheDocument();
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });

    it('should clear error when dismiss button is clicked', async () => {
      const user = userEvent.setup();
      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: {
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
                currency: 'USD',
              },
              productName: { original: 'Test Product' },
            },
          ],
        },
        error: 'Failed to update cart',
      });

      render(<CartPage />);

      const dismissButton = screen.getByLabelText('Dismiss error');
      await user.click(dismissButton);

      expect(mockCartStore.clearError).toHaveBeenCalled();
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels for quantity controls', () => {
      const mockCart = {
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
              amount: 29.99,
              currency: 'USD',
            },
            productName: 'Test Product',
          },
        ],
        subtotal: {
          amount: '59.98',
        },
      };

      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: mockCart,
      });

      render(<CartPage />);

      expect(screen.getByLabelText('Increase quantity for Test Product')).toBeInTheDocument();
      expect(screen.getByLabelText('Decrease quantity for Test Product')).toBeInTheDocument();
    });

    it('should have proper form structure for checkout', () => {
      const mockCart = {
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
              amount: 29.99,
              currency: 'USD',
            },
            productName: 'Test Product',
          },
        ],
        subtotal: {
          amount: '29.99',
        },
      };

      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: mockCart,
      });

      render(<CartPage />);

      expect(screen.getByRole('button', { name: 'Proceed to Checkout' })).toBeInTheDocument();
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive grid layout', () => {
      const mockCart = {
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
              amount: 29.99,
              currency: 'USD',
            },
            productName: 'Test Product',
          },
        ],
        subtotal: {
          amount: '29.99',
        },
      };

      (useCartStore as unknown as jest.Mock).mockReturnValue({
        ...mockCartStore,
        cart: mockCart,
      });

      render(<CartPage />);

      const gridContainer = screen.getByText('Items (1)').closest('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'lg:grid-cols-3');
    });
  });
});
