# Timmy's Woodworking

Complete MERN e-commerce system with three separate projects:

- `client`: customer storefront, no account required
- `admin`: admin-only management panel
- `backend`: Express/MongoDB REST API

Each project has its own `package.json`, `.env`, `README.md`, and dependencies.

## Local Startup

1. Start backend on port 5000 after configuring `backend/.env`.
2. Start client on port 5173.
3. Start admin on port 5174.

Demo payment waits two seconds, marks the payment successful, creates an order, and triggers customer/admin emails when SMTP is configured.

Admin login:
Email: admin@gmail.com
Password: admin123

After first login, update these credentials from the admin panel under Settings > Admin Account Security.
