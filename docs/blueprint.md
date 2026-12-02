# **App Name**: BarberFlow

## Core Features:

- User Authentication: Secure login and registration for clients and admins (barbers).
- Client Dashboard: Display client ID, personal info, appointment history, service/product catalog, and available time slots.
- Appointment Scheduling: Enable clients to choose date, time, and service, then redirect to payment. Final confirmation occurs upon payment approval, with conflict prevention.
- Payment Processing: Integrate PIX and credit card payment options via Mercado Pago/Stripe/Pagar.me, with webhook for status updates.
- Automated WhatsApp Notifications: Send confirmation messages to both barber and client upon successful payment, including appointment details and cancellation policy. It is implemented with the help of a tool. Simulate if a real WhatsApp number is unavailable, and log those in the system.
- Admin Panel: CRUD operations for services/cuts, combos, and products. Manage the working hours and visualizing the agenda. Also the admin can alter appointment status and assign combo to the clients. In the event of cancellation, refunds can be optionally handled depending on payment processor support
- Product Store with Shopping Cart: Functionality to browse products, add/remove items from a cart, calculate totals, and complete a checkout process. Product purchases also trigger notifications for both the barber and the customer.

## Style Guidelines:

- Primary color: Deep charcoal (#333333) for a premium, modern feel. This aligns with the user's request for a "barbearia premium" aesthetic.
- Background color: Light grey (#E0E0E0), providing a subtle contrast to the charcoal, and visual balance.
- Accent color: Gold (#FFD700) to highlight important elements, calls to action, and reflect a sense of luxury, matching the "dourado" element from the request.
- Headline font: 'Playfair', a modern serif with a fashionable, high-end feel.
- Body font: 'PT Sans', a humanist sans-serif with a modern look. Together with Playfair, this will be good pairing.
- Use sharp, minimalist icons related to barbering, appointments, and products.
- Clean, mobile-first responsive layout with clear spacing and prominent buttons.
- Subtle transitions and loading animations to enhance user experience.