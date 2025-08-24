'use client';

import React from 'react';
import { useCheckout } from '@/contexts/CheckoutContext';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/formatters';

export default function OrderReview() {
    const { state: checkoutState } = useCheckout();
    const { clearCart } = useCart();
    const { shippingAddress, paymentMethod, orderItems, subtotal, shippingCost, tax, total } = checkoutState;

    const handlePlaceOrder = async () => {
        // This would typically call an API to process the order
        // For now, we'll simulate the order placement
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Generate a mock order ID
            const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

            // Clear the cart after successful order
            clearCart();

            // In a real app, you would redirect to success page or update state
            console.log('Order placed successfully:', orderId);
        } catch (error) {
            console.error('Error placing order:', error);
        }
    };

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-semibold text-foreground mb-2">Review Your Order</h2>
                <p className="text-muted-foreground">
                    Please review your order details before confirming your purchase.
                </p>
            </div>

            <div className="space-y-6">
                {/* Order Items */}
                <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Order Items</h3>
                    <div className="space-y-3">
                        {orderItems.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 bg-muted rounded flex items-center justify-center">
                                        <span className="text-sm font-medium text-muted-foreground">
                                            {item.quantity}
                                        </span>
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-foreground">{item.title}</h4>
                                        <p className="text-sm text-muted-foreground">
                                            {item.brand && `${item.brand} • `}{item.category}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-medium text-foreground">
                                        {formatPrice(item.price)} × {item.quantity}
                                    </p>
                                    <p className="text-lg font-semibold text-primary">
                                        {formatPrice(item.price * item.quantity)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Shipping Information */}
                <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Shipping Information</h3>
                    <div className="p-4 bg-muted/30 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Name</p>
                                <p className="font-medium text-foreground">
                                    {shippingAddress.firstName} {shippingAddress.lastName}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Email</p>
                                <p className="font-medium text-foreground">{shippingAddress.email}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Phone</p>
                                <p className="font-medium text-foreground">{shippingAddress.phone}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Country</p>
                                <p className="font-medium text-foreground">{shippingAddress.country}</p>
                            </div>
                        </div>
                        <div className="mt-3">
                            <p className="text-sm text-muted-foreground">Address</p>
                            <p className="font-medium text-foreground">
                                {shippingAddress.address}<br />
                                {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Payment Information */}
                <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Payment Information</h3>
                    <div className="p-4 bg-muted/30 rounded-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-muted-foreground">Cardholder Name</p>
                                <p className="font-medium text-foreground">{paymentMethod.cardHolderName}</p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Card Number</p>
                                <p className="font-medium text-foreground">
                                    **** **** **** {paymentMethod.cardNumber.slice(-4)}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Expiry Date</p>
                                <p className="font-medium text-foreground">
                                    {paymentMethod.expiryMonth}/{paymentMethod.expiryYear}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Order Summary</h3>
                    <div className="p-4 bg-muted/30 rounded-lg space-y-3">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="font-medium text-foreground">{formatPrice(subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Shipping</span>
                            <span className="font-medium text-foreground">
                                {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Tax</span>
                            <span className="font-medium text-foreground">{formatPrice(tax)}</span>
                        </div>
                        <div className="border-t pt-3 flex justify-between">
                            <span className="text-lg font-semibold text-foreground">Total</span>
                            <span className="text-lg font-bold text-primary">{formatPrice(total)}</span>
                        </div>
                    </div>
                </div>

                {/* Terms and Conditions */}
                <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-start space-x-3">
                        <input
                            type="checkbox"
                            id="terms"
                            className="mt-1 h-4 w-4 text-primary focus:ring-primary border-border rounded"
                            required
                        />
                        <label htmlFor="terms" className="text-sm text-muted-foreground">
                            I agree to the{' '}
                            <a href="#" className="text-primary hover:underline">
                                Terms and Conditions
                            </a>{' '}
                            and{' '}
                            <a href="#" className="text-primary hover:underline">
                                Privacy Policy
                            </a>
                            . I understand that by placing this order, I am entering into a legally binding agreement.
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}
