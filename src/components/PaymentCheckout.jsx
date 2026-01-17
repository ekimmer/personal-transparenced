import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import paymentService from '../services/paymentService.js';

/**
 * Payment Checkout Component
 * 
 * Handles payment processing with Stripe Elements
 */
function CheckoutForm({ amount, recipientId, description, sessionId, onSuccess, onError }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [clientSecret, setClientSecret] = useState(null);

  useEffect(() => {
    // Create payment intent when component mounts
    const createIntent = async () => {
      try {
        const data = await paymentService.createPaymentIntent({
          amount,
          recipientId,
          description,
          sessionId,
        });
        setClientSecret(data.clientSecret);
      } catch (err) {
        setError(err.message);
        if (onError) onError(err);
      }
    };

    if (amount && recipientId) {
      createIntent();
    }
  }, [amount, recipientId, description, sessionId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements || !clientSecret) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        setError(submitError.message);
        setLoading(false);
        return;
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/payment-success`,
        },
        redirect: 'if_required',
      });

      if (confirmError) {
        setError(confirmError.message);
      } else if (paymentIntent.status === 'succeeded') {
        // Confirm payment on backend
        await paymentService.confirmPayment(paymentIntent.id);
        if (onSuccess) onSuccess(paymentIntent);
      }
    } catch (err) {
      setError(err.message || 'Payment failed');
      if (onError) onError(err);
    } finally {
      setLoading(false);
    }
  };

  if (!clientSecret) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing...' : `Pay $${(amount / 100).toFixed(2)}`}
      </button>
    </form>
  );
}

export default function PaymentCheckout({
  amount,
  recipientId,
  description,
  sessionId,
  onSuccess,
  onError,
}) {
  const [stripePromise, setStripePromise] = useState(null);

  useEffect(() => {
    const initStripe = async () => {
      try {
        const stripe = await paymentService.getStripe();
        setStripePromise(stripe);
      } catch (err) {
        console.error('Failed to initialize Stripe:', err);
        if (onError) onError(err);
      }
    };

    initStripe();
  }, []);

  if (!stripePromise) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Elements stripe={stripePromise} options={{ appearance: { theme: 'stripe' } }}>
      <CheckoutForm
        amount={amount}
        recipientId={recipientId}
        description={description}
        sessionId={sessionId}
        onSuccess={onSuccess}
        onError={onError}
      />
    </Elements>
  );
}





