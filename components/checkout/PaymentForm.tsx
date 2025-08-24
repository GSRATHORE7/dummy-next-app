'use client';

import React from 'react';
import { useCheckout } from '@/contexts/CheckoutContext';
import { PaymentMethod } from '@/contexts/CheckoutContext';

export default function PaymentForm() {
    const { state, updatePayment } = useCheckout();
    const { paymentMethod } = state;

    const handleInputChange = (field: keyof PaymentMethod, value: string) => {
        updatePayment({ [field]: value });
    };

    const formatCardNumber = (value: string) => {
        // Remove all non-digits
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        // Add spaces every 4 digits
        const matches = v.match(/\d{4,16}/g);
        const match = matches && matches[0] || '';
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        if (parts.length) {
            return parts.join(' ');
        } else {
            return v;
        }
    };

    const handleCardNumberChange = (value: string) => {
        const formatted = formatCardNumber(value);
        updatePayment({ cardNumber: formatted });
    };

    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 10 }, (_, i) => currentYear + i);
    const months = Array.from({ length: 12 }, (_, i) => i + 1);

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-semibold text-foreground mb-2">Payment Information</h2>
                <p className="text-muted-foreground">
                    Please provide your payment details to complete your order.
                </p>
            </div>

            <div className="space-y-6">
                {/* Card Number */}
                <div>
                    <label htmlFor="cardNumber" className="block text-sm font-medium text-foreground mb-2">
                        Card Number *
                    </label>
                    <input
                        type="text"
                        id="cardNumber"
                        value={paymentMethod.cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        required
                    />
                </div>

                {/* Cardholder Name */}
                <div>
                    <label htmlFor="cardHolderName" className="block text-sm font-medium text-foreground mb-2">
                        Cardholder Name *
                    </label>
                    <input
                        type="text"
                        id="cardHolderName"
                        value={paymentMethod.cardHolderName}
                        onChange={(e) => handleInputChange('cardHolderName', e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Enter the name on your card"
                        required
                    />
                </div>

                {/* Expiry Date and CVV */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="expiryMonth" className="block text-sm font-medium text-foreground mb-2">
                            Expiry Month *
                        </label>
                        <select
                            id="expiryMonth"
                            value={paymentMethod.expiryMonth}
                            onChange={(e) => handleInputChange('expiryMonth', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            required
                        >
                            <option value="">Month</option>
                            {months.map(month => (
                                <option key={month} value={month.toString().padStart(2, '0')}>
                                    {month.toString().padStart(2, '0')}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="expiryYear" className="block text-sm font-medium text-foreground mb-2">
                            Expiry Year *
                        </label>
                        <select
                            id="expiryYear"
                            value={paymentMethod.expiryYear}
                            onChange={(e) => handleInputChange('expiryYear', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            required
                        >
                            <option value="">Year</option>
                            {years.map(year => (
                                <option key={year} value={year.toString()}>
                                    {year}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label htmlFor="cvv" className="block text-sm font-medium text-foreground mb-2">
                            CVV *
                        </label>
                        <input
                            type="text"
                            id="cvv"
                            value={paymentMethod.cvv}
                            onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, ''))}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="123"
                            maxLength={4}
                            required
                        />
                    </div>
                </div>

                {/* Security Notice */}
                <div className="p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <div>
                            <p className="text-sm font-medium text-foreground mb-1">Secure Payment</p>
                            <p className="text-xs text-muted-foreground">
                                Your payment information is encrypted and secure. We never store your full card details.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Form Validation Notice */}
                <div className="p-4 bg-muted/30 rounded-lg">
                    <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Note:</span> All fields marked with * are required to proceed to the next step.
                    </p>
                </div>
            </div>
        </div>
    );
}
