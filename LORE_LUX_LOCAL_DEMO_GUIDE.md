# LORE LUX Local Demo Guide

## Demo mode

LORE LUX runs in a browser-only demonstration mode. Demo products, categories, orders, enquiries, settings and authentication state are stored in LocalStorage.

This mode does not connect to MongoDB, Cloudinary or external authentication. It is not production-secure and must not be reused as a production database or login system.

## Demo credentials

- Email: `demo@lorelux.com`
- Password: `LoreLuxDemo123!`

Open `/admin/login` to sign in.

## First visit

The demo service automatically creates realistic initial categories and products on the first visit. Existing browser data is not overwritten after initialization.

## Reset demo data

1. Open `/admin`.
2. Choose **Reset demo**.
3. Confirm the browser prompt.

The reset removes the demo login and restores the original seed products, categories and settings.

## LocalStorage location

The main data is stored under:

- `loreLuxDemoDatabase`

The demo login state is stored under:

- `loreLuxDemoAuthenticated`

Browser data is isolated per origin and browser profile. Clearing site data removes the demo database.

## Limits

LocalStorage is generally limited to approximately 5 MB per origin. Uploaded demo images are compressed and converted to browser data URLs. Very large or unsupported uploads may be rejected or may exceed browser storage quota.

LocalStorage authentication can be edited or removed by a browser user and must not be trusted for production access control.

## Switching back to production

The existing production API and Mongoose integration code remains separate and can be restored by configuring:

- A valid `MONGODB_URI`
- `JWT_SECRET`
- `ADMIN_SETUP_SECRET`
- Valid Cloudinary credentials
- `NEXT_PUBLIC_APP_URL` or `NEXT_PUBLIC_SITE_URL`

Before production deployment, replace demo authentication with server-side authentication, add secure authorization for every API route, use a production database and use Cloudinary or another managed image service.
