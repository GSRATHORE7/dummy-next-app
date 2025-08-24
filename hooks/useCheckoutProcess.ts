'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useCheckout } from '@/contexts/CheckoutContext';

export function useCheckoutProcess() {
    const router = useRouter();
    const { state: cartState, clearCart } = useCart();
    const {
        state: checkoutState,
        setOrderItems,
        setLoading,
        setError,
        setOrderId,
        nextStep,
        resetCheckout
    } = useCheckout();

    const initializeCheckout = useCallback(() => {
        if (cartState.items.length === 0) {
            router.push('/shop');
            return false;
        }

        setOrderItems(cartState.items);
        return true;
    }, [cartState.items, setOrderItems, router]);

    const proceedToNextStep = useCallback(() => {
        if (checkoutState.currentStep < 4) {
            nextStep();
        }
    }, [checkoutState.currentStep, nextStep]);

    const placeOrder = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            // Simulate API call to place order
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Generate order ID
            const orderId = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
            setOrderId(orderId);

            // Clear cart after successful order
            clearCart();

            // Move to success step
            nextStep();

            return { success: true, orderId };
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Failed to place order';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, [setLoading, setError, setOrderId, clearCart, nextStep]);

    const resetCheckoutProcess = useCallback(() => {
        resetCheckout();
        router.push('/shop');
    }, [resetCheckout, router]);

    return {
        // State
        cartState,
        checkoutState,

        // Actions
        initializeCheckout,
        proceedToNextStep,
        placeOrder,
        resetCheckoutProcess,

        // Computed
        canProceed: checkoutState.currentStep < 4,
        isLastStep: checkoutState.currentStep === 3,
        isComplete: checkoutState.currentStep === 4,
    };
}
