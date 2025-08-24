'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCheckout } from '@/contexts/CheckoutContext';
import Button from '@/components/ui/Button';
import { formatPrice } from '@/lib/formatters';

export default function CheckoutSuccess() {
    const router = useRouter();
    const { state, resetCheckout } = useCheckout();
    const { orderItems, total, shippingAddress } = state;

    // Generate a mock order ID for demonstration
    const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    useEffect(() => {
        // Reset checkout state after showing success
        const timer = setTimeout(() => {
            resetCheckout();
        }, 10000); // Reset after 10 seconds

        return () => clearTimeout(timer);
    }, [resetCheckout]);

    const handleContinueShopping = () => {
        resetCheckout();
        router.push('/shop');
    };

    const handleViewOrders = () => {
        resetCheckout();
        router.push('/dashboard');
    };

    return (
        <div className="text-center py-12">
            {/* Success Icon */}
            <div className="mb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Order Placed Successfully!</h1>
                <p className="text-muted-foreground text-lg">
                    Thank you for your purchase. Your order has been confirmed.
                </p>
            </div>

            {/* Order Details */}
            <div className="max-w-md mx-auto mb-8">
                <div className="bg-muted/30 rounded-lg p-6 space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Order ID:</span>
                        <span className="font-mono font-medium text-foreground">{orderId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Total Amount:</span>
                        <span className="font-semibold text-primary text-lg">{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Items:</span>
                        <span className="font-medium text-foreground">{orderItems.length}</span>
                    </div>
                </div>
            </div>

            {/* Shipping Information */}
            <div className="max-w-md mx-auto mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-3">Shipping to:</h3>
                <div className="bg-muted/30 rounded-lg p-4 text-left">
                    <p className="font-medium text-foreground">
                        {shippingAddress.firstName} {shippingAddress.lastName}
                    </p>
                    <p className="text-muted-foreground">{shippingAddress.address}</p>
                    <p className="text-muted-foreground">
                        {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
                    </p>
                    <p className="text-muted-foreground">{shippingAddress.country}</p>
                </div>
            </div>

            {/* Next Steps */}
            <div className="max-w-md mx-auto mb-8">
                <h3 className="text-lg font-semibold text-foreground mb-3">What happens next?</h3>
                <div className="space-y-3 text-left">
                    <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                            1
                        </div>
                        <div>
                            <p className="font-medium text-foreground">Order Confirmation</p>
                            <p className="text-sm text-muted-foreground">
                                You&apos;ll receive an email confirmation with your order details.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                            2
                        </div>
                        <div>
                            <p className="font-medium text-foreground">Processing</p>
                            <p className="text-sm text-muted-foreground">
                                We&apos;ll process your order and prepare it for shipping.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium mt-0.5">
                            3
                        </div>
                        <div>
                            <p className="font-medium text-foreground">Shipping</p>
                            <p className="text-sm text-muted-foreground">
                                You&apos;ll receive tracking information once your order ships.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                    onClick={handleContinueShopping}
                    variant="outline"
                    className="min-w-[200px]"
                >
                    Continue Shopping
                </Button>
                <Button
                    onClick={handleViewOrders}
                    className="min-w-[200px]"
                >
                    View My Orders
                </Button>
            </div>

            {/* Help Section */}
            <div className="mt-12 max-w-md mx-auto">
                <p className="text-sm text-muted-foreground mb-4">
                    Need help? Contact our customer support team.
                </p>
                <div className="flex justify-center space-x-6 text-sm">
                    <a href="mailto:support@example.com" className="text-primary hover:underline">
                        support@example.com
                    </a>
                    <a href="tel:+1-800-123-4567" className="text-primary hover:underline">
                        +1-800-123-4567
                    </a>
                </div>
            </div>
        </div>
    );
}
