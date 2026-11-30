# AyurvaPro Affiliate Portal

This is the standalone affiliate frontend. It uses the existing AyurvaPro API for account sign-in, affiliate enrollment, package catalog and orders, Razorpay verification, referral links, video campaigns, and commission reporting.

## Run locally

1. Start the backend on `http://localhost:5000`.
2. Copy `.env.example` to `.env.local` and adjust the URLs if your services use different addresses.
3. Install dependencies and start the portal:

   ```sh
   npm install
   npm run dev
   ```

Vite serves this app at `http://localhost:5173`. The backend already allows this local origin.

## Affiliate flow

1. Register with your name, phone number, date of birth, email address, and gender; verify the phone with OTP. Returning users can sign in with phone OTP.
2. The affiliate workspace opens after sign-up. Complete any remaining address details and accept the current programme policies.
3. Choose an active package from the admin-managed catalog, enter a shipping address, and pay through Razorpay.
4. After Razorpay verifies payment, the backend updates the affiliate dashboard and activates referral features when profile and policy requirements are complete. Default pending risk status is cleared for this verified payment; explicit review or blocked risk holds remain in place.
5. Once activated, create package or video-campaign referral links. Links open the storefront's `/refer-and-earn?affiliate_ref=...` route, which records visits through the backend consent and attribution endpoints.

Package prices, payment verification, referral attribution, and commission calculations remain server-controlled. The portal stores its session under `ayurvapro-affiliate-token`, separate from the MLM member session.

## Environment

- `VITE_API_URL`: backend API base URL.
- `VITE_STOREFRONT_URL`: storefront base URL used to form public referral links.
