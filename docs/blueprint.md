# **App Name**: CanteenConnect

## Core Features:

- User Authentication: Secure Firebase Authentication with email/password login and user role management (admin/user).
- Categorized Menu Display: Display menu items fetched from Firestore in a responsive grid, with category filters (Breakfast, Lunch, etc.).
- Favorites Management: Allow users to mark menu items as favorites, stored in Firestore, and view them in a separate 'My Favorites' tab.
- Order Placement: Enable users to add items to a cart, choose payment method (Cash/UPI), and place orders, which are stored in Firestore.
- Real-time Order Tracking: Provide live status updates on orders using Firestore real-time listeners, with statuses like 'Pending', 'Preparing', 'Ready', and 'Completed'.
- Menu Management (Admin): Allow admins to add, edit, and delete menu items in Firestore, including uploading images to Firebase Storage and toggling availability.
- Admin Dashboard for Order Updates: Admin interface to view all orders sorted by timestamp (first-come-first-serve) and update order statuses, reflecting in real-time for users.

## Style Guidelines:

- Primary color: Orange (#FF9933) to evoke a sense of warmth, appetite, and activity in a canteen setting.
- Background color: Very light orange (#FFF2E6), close in hue to the primary but almost desaturated, to provide a clean and inviting backdrop.
- Accent color: Yellow-orange (#FFB84D), slightly different in brightness and saturation, for highlighting important elements.
- Body and headline font: 'PT Sans', a humanist sans-serif, which is both modern and has some warmth. 
- Code font: 'Source Code Pro' for any displayed code (e.g., for the UPI demo).
- Use clean and consistent icons to represent different menu categories and order statuses.
- Subtle animations and transitions for order status updates and menu interactions.