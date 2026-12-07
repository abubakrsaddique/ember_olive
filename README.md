# Ember & Olive

## Project Overview

Ember & Olive is a modern, responsive, animated restaurant website built with Next.js, TypeScript and Tailwind CSS. It presents the restaurant's story, menu, guest reviews and opening hours, and lets visitors book a table, place a delivery order and manage their cart. Confirmations are sent to the guest and the restaurant owner by email and WhatsApp.

The whole visual identity (colors, radii, shadows and motion timing) lives in a single theme file, so the look of the site can be changed without touching the components.

## Live Website

Live link: to be added once the site is deployed.

## Repository Structure

```
ember-and-olive/          (repository root)
├── .gitignore
├── ember-and-olive/      ← Next.js website (deploy on Vercel)
└── wa-service/           ← WhatsApp service (deploy on an always-on server)
```

## Tech Stack

- Next.js (App Router), React and TypeScript
- Tailwind CSS v4 for styling
- GSAP with `@gsap/react` for the hero intro and scroll animations
- Motion (`motion/react`) for interface and menu animations
- Zustand for the cart, persisted in localStorage
- Zod for form and order validation
- Lucide React for icons
- Nodemailer with Gmail for email notifications
- whatsapp-web.js and Express for the WhatsApp notification service

## Features

- **Responsive design:** Optimized for desktop, tablet and mobile, with a mobile menu and cart.
- **Theme system:** All colors, radii, shadows and motion values are defined in `src/theme/theme.ts`.
- **Animated hero:** GSAP timeline for the headline, text and hero image, with floating highlight chips.
- **About section:** Story image with scroll-based parallax and staggered text reveal.
- **Menu:** Category tabs with animated pill indicator, item images, PKR pricing, tags and sold-out state. Items are managed in `src/content/menu.ts`.
- **Cart and ordering:** Add-to-order buttons, a slide-in cart drawer, quantity controls and a checkout form. Prices are recalculated on the server, so they cannot be changed from the browser.
- **Table reservations:** Validated booking form with date, time, party size and special requests.
- **Notifications:** Each reservation and order sends a confirmation to the guest and a new-booking alert to the owner, by email (Gmail) and WhatsApp.
- **Reviews:** Rotating guest testimonials with star ratings.
- **Accessible motion:** Animations are simple and the layout works without them.

## Getting Started

### Prerequisites

- Node.js 20.6 or newer
- A Gmail account with an App Password
- A WhatsApp account dedicated to sending notifications

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ember-and-olive.git
cd ember-and-olive
```

### 2. Install and run the website

```bash
cd ember-and-olive
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

### 3. Install and run the WhatsApp service

Open a second terminal:

```bash
cd wa-service
npm install
cp .env.example .env           # Windows: copy .env.example .env
npm start
```

Scan the QR code shown in the terminal from WhatsApp → Settings → Linked Devices. Once you see `WhatsApp client ready`, the service is running.

## Environment Variables

**`ember-and-olive/.env.local`**

| Variable             | Description                                                    |
| -------------------- | -------------------------------------------------------------- |
| `GMAIL_USER`         | Gmail address used to send emails                              |
| `GMAIL_APP_PASSWORD` | 16-character Gmail App Password                                |
| `OWNER_EMAIL`        | Email address that receives new booking and order alerts       |
| `WA_SERVICE_URL`     | URL of the WhatsApp service, e.g. `http://localhost:4000`      |
| `WA_API_KEY`         | Shared secret, must match the one in `wa-service/.env`         |
| `OWNER_WHATSAPP`     | Owner's WhatsApp number with country code, e.g. `923001234567` |

**`wa-service/.env`**

| Variable      | Description                                                       |
| ------------- | ----------------------------------------------------------------- |
| `PORT`        | Port for the service, default `4000`                              |
| `WA_API_KEY`  | Shared secret, must match the one in `ember-and-olive/.env.local` |
| `CHROME_PATH` | Optional path to Chrome or Chromium if Puppeteer cannot find it   |

Never commit `.env` or `.env.local` files. They are listed in `.gitignore`.

## Customization

- **Colors, fonts and motion:** Edit `src/theme/theme.ts` and `src/theme/fonts.ts`.
- **Menu items, prices and images:** Edit `src/content/menu.ts`. Put images in `public/menu/` and reference them as `/menu/file-name.jpg`. Prices are in PKR.
- **Restaurant details, hours and reviews:** Edit `src/content/restaurant.ts`.
- **Hero and About images:** Replace the files in `public/menu/` with the same names, or update the `src` paths in `Hero.tsx` and `About.tsx`.

## Deployment

- **Website:** Deploy the `ember-and-olive` folder to Vercel. Add the same variables from `.env.local` in the project settings, and set `WA_SERVICE_URL` to the public HTTPS URL of the WhatsApp service.
- **WhatsApp service:** Deploy the `wa-service` folder to an always-on host such as a VPS, Railway or Render with a persistent disk, so the WhatsApp session is kept. Use a process manager such as `pm2` to restart it after crashes.

Serverless platforms such as Vercel cannot run the WhatsApp service, because it must stay connected.

## Notes

- `whatsapp-web.js` is an unofficial library. Use a dedicated WhatsApp number and send only transactional messages, such as confirmations.
- Gmail has a daily sending limit, which is enough for a small restaurant. For higher volume, use a custom domain with a transactional email service.
- Orders and reservations are currently sent as notifications and are not stored in a database.

## Conclusion

Ember & Olive is a clean, responsive restaurant website that combines a themeable design, smooth animations and a working ordering and reservation flow. It is built with modern web technologies and is easy to adapt for other restaurants by changing the content and theme files.

## Author

@abubakrsaddique
