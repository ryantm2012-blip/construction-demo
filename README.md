# RYAFFAN — Construction, Renovations & Home Improvement Website

Official website for **RYAFFAN**, built with React, TypeScript, Tailwind CSS, Vite, Express (local development/Node server), and Vercel Serverless Functions (`/api/quote`).

---

## 1. Installing Dependencies

Ensure Node.js 20+ and npm are installed, then run:

```bash
npm install
```

---

## 2. Running the Website Locally

Start the local full-stack development server (serves both the Vite React frontend and `/api/quote` on port `3000`):

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 3. Building the Project

Create an optimized production bundle in `dist/`:

```bash
npm run build
```

To verify TypeScript types without emitting files:

```bash
npm run lint
```

To run the built production server locally:

```bash
npm start
```

---

## 4. Configuring the Email Provider (Resend)

Quotation requests and Quick Contact email messages are sent server-side via **[Resend](https://resend.com)** to `ryantm2012@gmail.com` with the customer's email address set as `reply_to`.

1. Create a Resend account at [https://resend.com](https://resend.com).
2. Generate an API key in **API Keys** (`re_...`).
3. For production use, verify your sending domain in Resend (**Domains** -> add DNS records) so emails can be sent from an address on your domain (e.g. `RYAFFAN Quotes <quotes@yourdomain.com>`).
   - Note: For initial testing before verifying a custom domain, Resend provides `onboarding@resend.dev` which can send to the email address registered on your Resend account.

---

## 5. Environment Variables

Configure these environment variables locally in `.env` (never commit `.env` to Git) and in your Vercel project settings (**Project -> Settings -> Environment Variables**):

| Variable | Required | Description |
| :--- | :--- | :--- |
| `RESEND_API_KEY` | **Yes** (for email) | Your private Resend API key (`re_...`). Stored strictly on the server and never exposed to client code. |
| `RESEND_FROM_EMAIL` | Recommended | Verified sender address in Resend, e.g. `RYAFFAN Quotes <quotes@yourdomain.com>`. Defaults to `RYAFFAN Quotes <onboarding@resend.dev>` if omitted. |

> **Important:** If `RESEND_API_KEY` is not set, `/api/quote` returns HTTP `503` and the UI clearly displays which environment variable is missing rather than falsely claiming an email was sent.

---

## 6. Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite (`npm run build`, output directory `dist`) and deploys `/api/quote.ts` as a Serverless Function.
4. Add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` under **Settings -> Environment Variables** for Production (and Preview if desired).
5. Trigger a deployment.

---

## 7. Testing Email & WhatsApp Functionality

### Testing Email Delivery
1. Ensure `RESEND_API_KEY` is configured in `.env` (locally) or Vercel Environment Variables.
2. Open the **Let's Talk About Your Project** form or the bottom-right **Quick Contact** panel.
3. Fill in your details, optionally attach up to 3 JPG/PNG/WebP photos (max 2 MB each), and click **SUBMIT QUOTATION REQUEST** (or **SEND VIA EMAIL**).
4. Verify:
   - Without `RESEND_API_KEY`, the form displays an explicit configuration error and does not show a fake success message.
   - With a valid `RESEND_API_KEY`, the form displays `"THANK YOU FOR CONTACTING RYAFFAN!"` and delivers the formatted email + photo attachments to `ryantm2012@gmail.com` with your customer email as `Reply-To`.

### Testing WhatsApp Functionality
1. Click **CHAT ON WHATSAPP** in the Hero, **WHATSAPP US** in the Contact section, or **SEND YOUR REQUEST VIA WHATSAPP** in the Quotation Form / Quick Contact panel.
2. Verify it opens `https://wa.me/2773744288` with URL-encoded project details prefilled so you can review and send the message inside WhatsApp.

---

## Project Notes
- **Demo Testimonials**: The three testimonials in the *What Our Clients Say* section are clearly labeled as fictional demonstration examples.
- **Gallery Imagery**: The images in *See What's Possible* are illustrative project examples.
- **Compliance**: Electrical, plumbing, and structural enquiries include clear notices that project scope is assessed upfront and qualified professionals may be required for regulated work.
