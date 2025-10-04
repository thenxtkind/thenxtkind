import '@testing-library/jest-dom';
import 'jest-axe/extend-expect';

// Mock cart store
jest.mock('@/hooks/useCartStore', () => ({
  useCartStore: () => ({
    counter: 0,
    getCart: jest.fn(),
  }),
}));

// Mock environment variables
process.env.NEXT_PUBLIC_WIX_CLIENT_ID = 'test-client-id';
