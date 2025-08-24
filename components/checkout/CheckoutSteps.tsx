'use client';

import React from 'react';
import { useCheckout } from '@/contexts/CheckoutContext';
import { useCheckoutProcess } from '@/hooks/useCheckoutProcess';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ShippingForm from './ShippingForm';
import PaymentForm from './PaymentForm';
import OrderReview from './OrderReview';
import CheckoutSuccess from './CheckoutSuccess';

const steps = [
    { id: 1, title: 'Shipping', description: 'Delivery information' },
    { id: 2, title: 'Payment', description: 'Payment method' },
    { id: 3, title: 'Review', description: 'Order confirmation' },
    { id: 4, title: 'Complete', description: 'Order placed' },
];

export default function CheckoutSteps() {
    const { state, nextStep, previousStep, canProceedToNext } = useCheckout();
    const { placeOrder, checkoutState } = useCheckoutProcess();
    const { currentStep } = state;

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return <ShippingForm />;
            case 2:
                return <PaymentForm />;
            case 3:
                return <OrderReview />;
            case 4:
                return <CheckoutSuccess />;
            default:
                return <ShippingForm />;
        }
    };

    const renderStepIndicator = () => {
        return (
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.id}>
                            {/* Step Circle */}
                            <div className="flex flex-col items-center">
                                <div
                                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${currentStep >= step.id
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-muted text-muted-foreground'
                                        }`}
                                >
                                    {currentStep > step.id ? (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    ) : (
                                        step.id
                                    )}
                                </div>
                                <div className="mt-2 text-center">
                                    <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-foreground' : 'text-muted-foreground'
                                        }`}>
                                        {step.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground hidden sm:block">
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                            {/* Connector Line */}
                            {index < steps.length - 1 && (
                                <div className={`flex-1 h-0.5 mx-4 ${currentStep > step.id ? 'bg-primary' : 'bg-muted'
                                    }`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </div>
        );
    };

    const renderNavigation = () => {
        if (currentStep === 4) return null; // No navigation on success page

        return (
            <div className="flex justify-between items-center mt-8 pt-6 border-t">
                <Button
                    onClick={previousStep}
                    variant="outline"
                    disabled={currentStep === 1}
                >
                    Previous
                </Button>

                <div className="flex items-center space-x-4">
                    {currentStep < 3 && (
                        <Button
                            onClick={nextStep}
                            disabled={!canProceedToNext()}
                        >
                            Continue to {steps[currentStep]?.title}
                        </Button>
                    )}

                    {currentStep === 3 && (
                        <Button
                            onClick={placeOrder}
                            disabled={!canProceedToNext() || checkoutState.isLoading}
                            className="min-w-[140px]"
                        >
                            {checkoutState.isLoading ? 'Processing...' : 'Place Order'}
                        </Button>
                    )}
                </div>
            </div>
        );
    };

    return (
        <div>
            {renderStepIndicator()}

            <Card className="p-6">
                {renderStepContent()}
            </Card>

            {renderNavigation()}
        </div>
    );
}
