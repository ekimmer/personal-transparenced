# Stripe Payment Integration Setup Guide

This guide will help you set up Stripe payments in your tutor insight engine application.

## Overview

The Stripe integration includes:

- **Section A**: Admin pays tutors (payroll)
- **Section B**: Parents pay admins (with fee pass-through)
- **Split Payments**: Automatic split between tutor and admin
- **Package Purchases**: Session packages with discounts
- **Refunds**: Full and partial refund support

## Prerequisites

1. A Stripe account (sign up at https://stripe.com)
2. Stripe API keys (from Stripe Dashboard)

## Backend Setup

### 1. Install Dependencies

The Stripe package should already be installed. If not:

```bash
cd api
npm install stripe
```

### 2. Configure Environment Variables

Add these to your `api/.env` file:

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

**Getting your Stripe keys:**

1. Go to https://dashboard.stripe.com/apikeys
2. Copy your **Secret key** (starts with `sk_test_` for test mode)
3. Copy your **Publishable key** (starts with `pk_test_` for test mode)

**Setting up webhooks:**

1. Go to https://dashboard.stripe.com/webhooks
2. Click "Add endpoint"
3. Set endpoint URL to: `https://yourdomain.com/api/payments/webhook`
4. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`
5. Copy the **Signing secret** (starts with `whsec_`)

### 3. Set Up Stripe Connect (for Split Payments)

For split payments to work, you need Stripe Connect:

1. Go to https://dashboard.stripe.com/connect/overview
2. Enable Stripe Connect
3. Set up Connect accounts for tutors and admins
4. Store the Connect account IDs in the User model's `stripeConnectAccountId` field

## Frontend Setup

### 1. Install Dependencies

The Stripe packages should already be installed. If not:

```bash
npm install @stripe/stripe-js @stripe/react-stripe-js
```

### 2. Environment Variables

The frontend will automatically fetch the publishable key from the backend, so no frontend environment variables are needed.

## API Endpoints

### Payment Endpoints

- `POST /api/payments/create-intent` - Create payment intent
- `POST /api/payments/confirm` - Confirm payment
- `GET /api/payments/transactions` - Get user transactions
- `GET /api/payments/transactions/:id` - Get single transaction

### Split Payment Endpoints

- `POST /api/payments/split` - Create split payment
- `GET /api/payments/split/:transactionId` - Get split payment details

### Payroll Endpoints (Section A)

- `POST /api/payments/payroll` - Create payroll payment (admin only)
- `GET /api/payments/payroll` - Get payroll history (admin only)

### Package Endpoints

- `GET /api/payments/packages` - Get available packages
- `POST /api/payments/packages/purchase` - Purchase package
- `POST /api/payments/packages` - Create package (admin only)
- `PUT /api/payments/packages/:id` - Update package (admin only)

### Refund Endpoints

- `POST /api/payments/refund` - Create refund
- `GET /api/payments/transactions/:id/refunds` - Get refunds

### Webhook Endpoint

- `POST /api/payments/webhook` - Stripe webhook handler

## Usage Examples

### Frontend: Create Payment

```javascript
import paymentService from "./services/paymentService.js";
import PaymentCheckout from "./components/PaymentCheckout.jsx";

// In your component
<PaymentCheckout
  amount={10000} // $100.00 in cents
  recipientId={adminUserId}
  description="Session payment"
  sessionId={sessionId}
  onSuccess={(paymentIntent) => {
    console.log("Payment succeeded!", paymentIntent);
  }}
  onError={(error) => {
    console.error("Payment failed:", error);
  }}
/>;
```

### Frontend: Purchase Package

```javascript
import PackagePurchase from "./components/PackagePurchase.jsx";

<PackagePurchase
  onPurchaseSuccess={() => {
    console.log("Package purchased successfully!");
  }}
/>;
```

### Frontend: View Transactions

```javascript
import TransactionHistory from "./components/TransactionHistory.jsx";

<TransactionHistory type="parent_to_admin" limit={20} />;
```

### Backend: Create Split Payment

After a parent payment succeeds, create a split payment:

```javascript
// This would typically be called automatically after payment confirmation
const splitResult = await paymentService.createSplitPayment({
  transactionId: transaction._id,
  tutorAmount: 5000, // $50.00 in cents
  adminAmount: 5000, // $50.00 in cents
  tutorId: tutorUserId,
});
```

### Backend: Create Payroll Payment

```javascript
const payroll = await paymentService.createPayrollPayment({
  tutorId: tutorUserId,
  amount: 5300, // $53.00 in cents
  description: "Weekly payroll",
  sessionId: sessionId,
});
```

## Payment Flow

### Parent to Admin Payment (Section B)

1. Parent initiates payment through `PaymentCheckout` component
2. Frontend calls `POST /api/payments/create-intent`
3. Backend creates Stripe payment intent
4. Frontend uses Stripe Elements to collect payment
5. Payment is confirmed via Stripe
6. Backend webhook updates transaction status
7. (Optional) Create split payment to automatically split funds

### Admin to Tutor Payroll (Section A)

1. Admin creates payroll payment via `POST /api/payments/payroll`
2. Backend creates Stripe transfer to tutor's Connect account
3. Transaction is recorded in database

### Package Purchase

1. User selects package
2. Frontend calls `POST /api/payments/packages/purchase`
3. Backend creates payment intent
4. User completes payment via Stripe Elements
5. Credits are added to user account on successful payment

## Database Models

### Transaction Model

Tracks all payment transactions with:

- Payment intent ID
- Transaction type (parent_to_admin, admin_to_tutor, package_purchase, refund)
- Payer and recipient IDs
- Amounts (total, after fees, fees)
- Split payment details
- Status and timestamps

### Package Model

Defines session packages with:

- Name and description
- Number of sessions
- Price and discount information
- Active status

### PaymentSplit Model

Tracks split payments with:

- Transaction reference
- Split amounts (tutor/admin)
- Transfer IDs
- Status and errors

## Testing

### Test Mode

Use Stripe test mode keys (starting with `sk_test_` and `pk_test_`).

Test card numbers:

- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- 3D Secure: `4000 0025 0000 3155`

### Webhook Testing

Use Stripe CLI for local webhook testing:

```bash
stripe listen --forward-to localhost:9090/api/payments/webhook
```

## Security Considerations

1. **Never expose secret keys** - Only use publishable keys in frontend
2. **Verify webhook signatures** - Always verify Stripe webhook signatures
3. **Use HTTPS in production** - Stripe requires HTTPS for webhooks
4. **Validate amounts** - Always validate payment amounts on the backend
5. **Handle errors gracefully** - Implement proper error handling for failed payments

## Troubleshooting

### Payment Intent Creation Fails

- Check Stripe secret key is correct
- Verify user has Stripe customer ID
- Check amount is valid (minimum $1.00)

### Webhook Not Working

- Verify webhook secret is correct
- Check webhook endpoint is accessible
- Ensure raw body is used for signature verification
- Check Stripe dashboard for webhook delivery logs

### Split Payment Fails

- Verify both tutor and admin have Stripe Connect accounts
- Check Connect account IDs are stored in User model
- Ensure payment intent has succeeded before creating split

## Next Steps

1. Set up Stripe Connect accounts for tutors and admins
2. Create default packages in the database
3. Add payment UI to your application pages
4. Set up webhook endpoint in production
5. Test payment flows thoroughly
6. Monitor transactions in Stripe dashboard

## Support

For Stripe-specific issues, refer to:

- Stripe Documentation: https://stripe.com/docs
- Stripe Support: https://support.stripe.com

For application-specific issues, check the code comments and error logs.
