# Ecommerce integration note

The old website ZIP contained a separate Express/MongoDB ecommerce backend on port 5000 with its own product/order collections and Razorpay checkout. That backend is intentionally not included in this integrated release.

The storefront now calls the Stage 18 API on port 4001 (`/api/v1/products`, customer OTP routes and `/api/v1/orders`) so POS, Admin and website use the same catalogue and order database. Checkout submits an order request only; no payment gateway is invoked. Configure manual order review in Admin so the store sets the final delivery charge and payable amount before the customer confirms.

Website orders are tagged with `source: website` and can be viewed in the POS Online Orders tab. Payment method is COD; no gateway is invoked.
