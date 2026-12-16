# Personal Portfolio — Abhishek Kumar

A modern, interactive personal portfolio built with **React** and **Vite**, featuring a 3D physics-enabled ID card (`@react-three/fiber` & `@react-three/rapier`), light/dark theme toggle, particle background, and sections for **About**, **Skills**, **Projects**, **Education**, **Achievements**, **Certificates**, and **Contact**.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Contact Form Architecture (How Email Delivery Works)

Since this portfolio is a static React + Vite frontend with no custom backend or SMTP server—and browsers can't open raw SMTP connections directly—it integrates a serverless form-to-email API (**Web3Forms**) in `src/components/Contact.jsx`.

When a user submits the form:
1. React validates the controlled inputs (`name`, `email`, `message`) on the client.
2. It sends an async `POST` JSON request (`https://api.web3forms.com/submit`) via `fetch` with a 10-second `AbortController` timeout so the UI never hangs on slow or blocked networks.
3. The submit button is disabled with a `SENDING...` state during the request to prevent duplicate submissions.
4. Accessible inline success or error feedback is rendered using `role="status"` and `aria-live="polite"`.

### Environment Setup

To use your own Web3Forms key locally, create a `.env.local` file in the project root:

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```
