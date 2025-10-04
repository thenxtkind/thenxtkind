"use client";

import { useState } from "react";
import { useWixClient } from "@/hooks/useWixClientContext";
import { useCartStore } from "@/hooks/useCartStore";
import { useNotification } from "@/context/NotificationContext";

interface SubscriptionPlan {
    _id: string;
    name?: string;
    billingCycle?: string;
    price?: {
        amount: number;
    };
}

interface SubscriptionAddProps {
    productId: string;
    variantId: string;
    stockNumber: number;
    subscriptionPlans?: SubscriptionPlan[];
    onPurchaseTypeChange?: (type: 'one-time' | 'subscription', planId?: string) => void;
}

const SubscriptionAdd = ({ 
    productId, 
    variantId, 
    stockNumber, 
    subscriptionPlans = [],
    onPurchaseTypeChange 
}: SubscriptionAddProps) => {
    const [quantity, setQuantity] = useState(1);
    const [purchaseType, setPurchaseType] = useState<'one-time' | 'subscription'>('one-time');
    const [selectedPlan, setSelectedPlan] = useState<string>('');
    const { wixClient } = useWixClient();
    const { addItem } = useCartStore();
    const { addNotification } = useNotification();

    const handlePurchaseTypeChange = (type: 'one-time' | 'subscription', planId?: string) => {
        setPurchaseType(type);
        setSelectedPlan(planId || '');
        onPurchaseTypeChange?.(type, planId);
    };

    const handleAddToCart = async () => {
        if (quantity <= 0) {
            addNotification("Please select a valid quantity", "error");
            return;
        }

        if (quantity > stockNumber) {
            addNotification("Quantity exceeds available stock", "error");
            return;
        }

        if (stockNumber === 0) {
            addNotification("Product is out of stock", "error");
            return;
        }

        try {
            if (purchaseType === 'subscription' && selectedPlan) {
                // Handle subscription purchase
                // Note: This would need to be implemented based on your Wix subscription setup
                addNotification("Subscription functionality coming soon!", "info");
                return;
            }

            // Handle one-time purchase
            await addItem(wixClient, productId, variantId, quantity);
            addNotification("Product added to cart successfully!");
            setQuantity(1);
        } catch (error) {
            addNotification("Failed to add product to cart", "error");
            console.error("Add to cart error:", error);
        }
    };

    const handleQuantityChange = (newQuantity: number) => {
        if (newQuantity >= 1 && newQuantity <= stockNumber) {
            setQuantity(newQuantity);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value) || 0;
        if (value > stockNumber) {
            setQuantity(stockNumber);
        } else {
            setQuantity(value);
        }
    };

    return (
        <div className="space-y-6">
            {/* Purchase Type Selection */}
            <div className="space-y-4">
                <h4 className="font-bold text-gray-900">Purchase Options</h4>
                
                {/* One-time Purchase Option */}
                <div 
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        purchaseType === 'one-time' 
                            ? 'border-[#7ED957] bg-green-50' 
                            : 'border-gray-200 hover:border-green-300'
                    }`}
                    onClick={() => handlePurchaseTypeChange('one-time')}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 ${
                                purchaseType === 'one-time' 
                                    ? 'border-[#7ED957] bg-[#7ED957]' 
                                    : 'border-gray-300'
                            }`}>
                                {purchaseType === 'one-time' && (
                                    <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                                )}
                            </div>
                            <div>
                                <h5 className="font-bold text-gray-900">One-time Purchase</h5>
                                <p className="text-sm text-gray-600">Buy once, no commitment</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subscription Options */}
                {subscriptionPlans.length > 0 && (
                    <div className="space-y-3">
                        {subscriptionPlans.map((plan: SubscriptionPlan, index: number) => (
                            <div 
                                key={index}
                                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                                    purchaseType === 'subscription' && selectedPlan === plan._id
                                        ? 'border-[#7ED957] bg-green-50' 
                                        : 'border-gray-200 hover:border-green-300'
                                }`}
                                onClick={() => handlePurchaseTypeChange('subscription', plan._id)}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-4 h-4 rounded-full border-2 ${
                                            purchaseType === 'subscription' && selectedPlan === plan._id
                                                ? 'border-[#7ED957] bg-[#7ED957]' 
                                                : 'border-gray-300'
                                        }`}>
                                            {purchaseType === 'subscription' && selectedPlan === plan._id && (
                                                <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                                            )}
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-gray-900">Subscribe & Save</h5>
                                            <p className="text-sm text-gray-600">
                                                {plan.name || `Every ${plan.billingCycle || 'month'}`}
                                            </p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className="bg-[#7ED957] text-white px-2 py-1 rounded-full text-xs font-bold">
                                                    Save 15%
                                                </span>
                                                <span className="text-xs text-gray-500">Cancel anytime</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-lg font-bold text-[#7ED957]">
                                            ₹{Number(plan.price?.amount || 0).toFixed(2)}
                                        </span>
                                        <p className="text-xs text-gray-500">
                                            per {plan.billingCycle || 'month'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Quantity Selection */}
            <div className="space-y-3">
                <label htmlFor="quantity" className="text-sm font-bold text-gray-700">
                    Quantity
                </label>
                <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                            type="button"
                            onClick={() => handleQuantityChange(quantity - 1)}
                            disabled={quantity <= 1}
                            className="px-3 py-2 text-gray-600 hover:text-[#7ED957] disabled:text-gray-400 disabled:cursor-not-allowed font-bold"
                            aria-label="Decrease quantity"
                        >
                            -
                        </button>
                        <input
                            type="number"
                            id="quantity"
                            min="1"
                            max={stockNumber}
                            value={quantity}
                            onChange={handleInputChange}
                            className="w-16 text-center border-none focus:outline-none bg-transparent font-bold"
                        />
                        <button
                            type="button"
                            onClick={() => handleQuantityChange(quantity + 1)}
                            disabled={quantity >= stockNumber}
                            className="px-3 py-2 text-gray-600 hover:text-[#7ED957] disabled:text-gray-400 disabled:cursor-not-allowed font-bold"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>
                    </div>
                    <span className="text-sm text-gray-500">
                        {stockNumber === 1 ? `${stockNumber} in stock` : stockNumber >= 999999 ? `${stockNumber} in stock` : `${stockNumber} available`}
                    </span>
                </div>
            </div>

            {/* Add to Cart Button */}
            <button
                onClick={handleAddToCart}
                disabled={stockNumber === 0}
                className={`w-full py-3 px-4 rounded-xl font-bold transition-colors duration-300 ${
                    purchaseType === 'subscription'
                        ? 'bg-[#7ED957] hover:bg-green-700 text-white'
                        : 'bg-[#7ED957] hover:bg-green-700 text-white'
                } disabled:bg-gray-400 disabled:cursor-not-allowed`}
            >
                {stockNumber === 0 
                    ? "Out of Stock" 
                    : purchaseType === 'subscription' 
                        ? "Start Subscription" 
                        : "Add to Cart"
                }
            </button>

            {/* Trust Signals */}
            <div className="flex items-center justify-center gap-6 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <span>Free Shipping</span>
                </div>
                <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>30-Day Returns</span>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionAdd;
