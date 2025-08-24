'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { usePersistentCart } from '@/hooks/usePersistentCart';
import { CartItem } from '@/contexts/CartContext';
import Button from './Button';
import Card from './Card';
import { formatPrice } from '@/lib/formatters';

interface CartDropdownProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CartDropdown({ isOpen, onClose }: CartDropdownProps) {
    const { state, removeItem, updateQuantity, clearCart } = usePersistentCart();
    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Handle click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleQuantityChange = (item: CartItem, newQuantity: number) => {
        if (newQuantity <= 0) {
            removeItem(item.id);
        } else {
            updateQuantity(item.id, newQuantity);
        }
    };

    const handleCheckout = () => {
        // Navigate to checkout page
        router.push('/checkout');
        onClose();
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/20 z-40"
                onClick={onClose}
            />

            {/* Dropdown */}
            <div ref={dropdownRef} className="absolute top-full right-0 mt-2 w-96 bg-background border border-border rounded-lg shadow-xl z-50">
                <div className="p-4">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-foreground">Shopping Cart</h3>
                        <button
                            onClick={onClose}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Cart Items */}
                    {state.items.length === 0 ? (
                        <div className="text-center py-8">
                            <svg className="h-12 w-12 text-muted-foreground mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            <p className="text-muted-foreground">Your cart is empty</p>
                            <p className="text-sm text-muted-foreground">Add some items to get started</p>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-3 max-h-64 overflow-y-auto">
                                {state.items.map((item) => (
                                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                                        {/* Product Image */}
                                        <div className="flex-shrink-0">
                                            <Image
                                                src={item.thumbnail}
                                                alt={item.title}
                                                width={48}
                                                height={48}
                                                className="h-12 w-12 rounded object-cover"
                                            />
                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-medium text-foreground truncate">
                                                {item.title}
                                            </h4>
                                            <p className="text-sm text-muted-foreground">
                                                {formatPrice(item.price)}
                                            </p>
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center space-x-2">
                                            <button
                                                onClick={() => handleQuantityChange(item, item.quantity - 1)}
                                                className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                                            >
                                                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                </svg>
                                            </button>

                                            <span className="text-sm font-medium text-foreground min-w-[20px] text-center">
                                                {item.quantity}
                                            </span>

                                            <button
                                                onClick={() => handleQuantityChange(item, item.quantity + 1)}
                                                className="h-6 w-6 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                                            >
                                                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                </svg>
                                            </button>
                                        </div>

                                        {/* Remove Button */}
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-muted-foreground hover:text-destructive transition-colors"
                                        >
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Cart Summary */}
                            <div className="border-t pt-4 mt-4">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm text-muted-foreground">Total Items:</span>
                                    <span className="font-medium text-foreground">{state.totalItems}</span>
                                </div>
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-lg font-semibold text-foreground">Total:</span>
                                    <span className="text-lg font-bold text-primary">{formatPrice(state.totalPrice)}</span>
                                </div>

                                {/* Action Buttons */}
                                <div className="space-y-2">
                                    <Button
                                        onClick={handleCheckout}
                                        className="w-full"
                                        disabled={state.items.length === 0}
                                    >
                                        Proceed to Checkout
                                    </Button>

                                    <div className="flex space-x-2">
                                        <Button
                                            onClick={clearCart}
                                            variant="outline"
                                            className="flex-1"
                                            disabled={state.items.length === 0}
                                        >
                                            Clear Cart
                                        </Button>

                                        <Button
                                            onClick={onClose}
                                            variant="secondary"
                                            className="flex-1"
                                        >
                                            Continue Shopping
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
