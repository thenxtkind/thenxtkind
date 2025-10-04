import { create } from "zustand";
import { WixClient } from "@/context/WixContext";
import { currentCart } from "@wix/ecom";

type CartState = {
    cart: currentCart.Cart | null;
    isLoading: boolean;
    counter: number;
    error: string | null;
    getCart: (wixClient: WixClient) => Promise<void>;
    addItem: (wixClient: WixClient, productId: string, variantId: string, quantity: number) => Promise<void>;
    removeItem: (wixClient: WixClient, itemId: string) => Promise<void>;
    updateQuantity: (wixClient: WixClient, itemId: string, quantity: number) => Promise<void>;
    clearError: () => void;
};

export const useCartStore = create<CartState>((set, get) => ({
    cart: null,
    isLoading: false, // Start with false to avoid infinite loading
    counter: 0,
    error: null,
    getCart: async (wixClient) => {
        console.log('Cart store: Starting getCart');
        set({ isLoading: true, error: null });
        try {
            const cart = await wixClient.currentCart.getCurrentCart();
            set({
                cart: cart || null,
                isLoading: false,
                counter: cart?.lineItems?.length ?? 0,
                error: null,
            });
        } catch (err) {
            // Handle cart not found error gracefully
            if (err && typeof err === 'object' && 'message' in err) {
                const errorMessage = (err as { message: string }).message;
                if (errorMessage.includes('OWNED_CART_NOT_FOUND') || errorMessage.includes('Cannot find cart by ownership')) {
                    // Cart doesn't exist, set empty cart
                    set({
                        cart: null,
                        isLoading: false,
                        counter: 0,
                        error: null,
                    });
                    return;
                }
            }
            set({ 
                isLoading: false, 
                error: 'Failed to load cart. Please try again.' 
            });
            console.error('Error loading cart:', err);
        }
    },
    addItem: async (wixClient, productId, variantId, quantity) => {
        set({ isLoading: true, error: null });
        try {
            if (!productId) {
                throw new Error('Product ID is required');
            }
            
            if (quantity <= 0) {
                throw new Error('Quantity must be greater than 0');
            }

            const response = await wixClient.currentCart.addToCurrentCart({
                lineItems: [
                    {
                        catalogReference: {
                            appId: process.env.NEXT_PUBLIC_WIX_APP_ID!,
                            catalogItemId: productId,
                            ...(variantId && { options: { variantId } }),
                        },
                        quantity: quantity,
                    },
                ],
            });
            
            set({
                cart: response.cart,
                counter: response.cart?.lineItems?.length ?? 0,
                isLoading: false,
                error: null,
            });
        } catch (error) {
            console.error('Error adding item to cart:', error);
            set({ 
                isLoading: false, 
                error: 'Failed to add item to cart. Please try again.' 
            });
        }
    },
    removeItem: async (wixClient, itemId) => {
        set({ isLoading: true, error: null });
        try {
            if (!itemId) {
                throw new Error('Item ID is required');
            }

            const response = await wixClient.currentCart.removeLineItemsFromCurrentCart([itemId]);
            set({
                cart: response.cart,
                counter: response.cart?.lineItems?.length ?? 0,
                isLoading: false,
                error: null,
            });
        } catch (error) {
            console.error('Error removing item from cart:', error);
            set({ 
                isLoading: false, 
                error: 'Failed to remove item from cart. Please try again.' 
            });
        }
    },
    updateQuantity: async (wixClient, itemId, quantity) => {
        set({ isLoading: true, error: null });
        try {
            if (!itemId) {
                throw new Error('Item ID is required');
            }
            
            if (quantity <= 0) {
                throw new Error('Quantity must be greater than 0');
            }

            // Find the item in the current cart to get its details
            const currentCart = get().cart;
            const item = currentCart?.lineItems?.find(lineItem => lineItem._id === itemId);
            
            if (!item) {
                throw new Error('Item not found in cart');
            }

            // Remove the item and add it back with the new quantity
            await wixClient.currentCart.removeLineItemsFromCurrentCart([itemId]);
            
            const response = await wixClient.currentCart.addToCurrentCart({
                lineItems: [
                    {
                        catalogReference: {
                            appId: process.env.NEXT_PUBLIC_WIX_APP_ID!,
                            catalogItemId: item.catalogReference?.catalogItemId || '',
                            ...(item.catalogReference?.options?.variantId && { 
                                options: { variantId: item.catalogReference.options.variantId } 
                            }),
                        },
                        quantity: quantity,
                    },
                ],
            });
            
            set({
                cart: response.cart,
                counter: response.cart?.lineItems?.length ?? 0,
                isLoading: false,
                error: null,
            });
        } catch (error) {
            console.error('Error updating item quantity:', error);
            set({ 
                isLoading: false, 
                error: 'Failed to update item quantity. Please try again.' 
            });
        }
    },
    clearError: () => {
        set({ error: null });
    }
}));
