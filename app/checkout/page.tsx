'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useCheckout } from '@/contexts/CheckoutContext';
import CheckoutSteps from '@/components/checkout/CheckoutSteps';
import Card from '@/components/ui/Card';

export default function CheckoutPage() {
    return <CheckoutContent />;
}

function CheckoutContent() {
    const router = useRouter();
    const { state: cartState } = useCart();
    const { state: checkoutState, setOrderItems } = useCheckout();

    // Redirect if cart is empty
    useEffect(() => {
        if (cartState.items.length === 0) {
            router.push('/shop');
        }
    }, [cartState.items.length, router]);

    // Initialize checkout with cart items
    useEffect(() => {
        if (cartState.items.length > 0 && checkoutState.orderItems.length === 0) {
            setOrderItems(cartState.items);
        }
    }, [cartState.items, checkoutState.orderItems.length, setOrderItems]);

    if (cartState.items.length === 0) {
        return null;
    }

    return (
        <div className="min-h-screen bg-background py-8">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
                    <p className="text-muted-foreground mt-2">
                        Complete your purchase in a few simple steps
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Checkout Form */}
                    <div className="lg:col-span-2">
                        <CheckoutSteps />
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="lg:col-span-1">
                        <OrderSummary />
                    </div>
                </div>
            </div>
        </div>
    );
}

function OrderSummary() {
    const { state: cartState } = useCart();
    const { state: checkoutState } = useCheckout();

    if (checkoutState.orderItems.length === 0) {
        return null;
    }

    return (
        <Card className="p-6 sticky top-8">
            <h3 className="text-lg font-semibold text-foreground mb-4">Order Summary</h3>

            {/* Items */}
            <div className="space-y-3 mb-4">
                {checkoutState.orderItems.map((item) => (
                    <div key={item.id} className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-muted rounded flex items-center justify-center">
                                <span className="text-xs font-medium text-muted-foreground">
                                    {item.quantity}
                                </span>
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-foreground truncate">
                                    {item.title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    ${item.price.toFixed(2)} each
                                </p>
                            </div>
                        </div>
                        <span className="text-sm font-medium text-foreground">
                            ${(item.price * item.quantity).toFixed(2)}
                        </span>
                    </div>
                ))}
            </div>

            {/* Totals */}
            <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-foreground">${checkoutState.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-foreground">
                        {checkoutState.shippingCost === 0 ? 'Free' : `$${checkoutState.shippingCost.toFixed(2)}`}
                    </span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="text-foreground">${checkoutState.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold border-t pt-2">
                    <span className="text-foreground">Total</span>
                    <span className="text-primary">${checkoutState.total.toFixed(2)}</span>
                </div>
            </div>

            {/* Free Shipping Notice */}
            {checkoutState.subtotal < 100 && (
                <div className="mt-4 p-3 bg-primary/10 border border-primary/20 rounded-lg">
                    <p className="text-sm text-primary text-center">
                        Add ${(100 - checkoutState.subtotal).toFixed(2)} more for free shipping!
                    </p>
                </div>
            )}
        </Card>
    );
}
