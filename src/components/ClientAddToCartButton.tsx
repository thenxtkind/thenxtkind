"use client";

import { useState } from "react";
import { useWixClient } from "@/hooks/useWixClientContext";
import { useCartStore } from "@/hooks/useCartStore";
import { useNotification } from "@/context/NotificationContext";
import { ButtonLoader } from "./Loader";

interface ClientAddToCartButtonProps {
  productId: string;
  variantId: string;
  stockNumber: number;
}

const ClientAddToCartButton = ({ productId, variantId, stockNumber }: ClientAddToCartButtonProps) => {
  const { wixClient } = useWixClient();
  const { addItem } = useCartStore();
  const { addNotification } = useNotification();
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLoading(true);
    try {
      await addItem(wixClient, productId, variantId, 1);
      addNotification("Product added to cart successfully!");
    } catch {
      addNotification("Failed to add product to cart", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={stockNumber === 0 || isLoading}
      className="w-full bg-green-800 text-white py-3 px-4 rounded-xl font-semibold hover:bg-green-900 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
    >
      {isLoading ? (
        <ButtonLoader text="Adding..." />
      ) : (
        stockNumber === 0 ? "Out of Stock" : "Add to Cart"
      )}
    </button>
  );
};

export default ClientAddToCartButton;