# Eslam Mohamed's portfolio

The source of my portfolio site. I'm a backend engineer working in Node.js and NestJS, building accounting, e-invoicing and real-time systems.

**Live site:** [eslammohamed.vercel.app](https://eslammohamed.vercel.app)

## What's on the site

- My experience, skills and education
- Work projects, each with a diagram of how it works: Hectar Plus accounting, ZATCA e-invoicing and live location tracking
- Personal projects, with links to demos, videos and code
- A contact form that sends me an email

It works on phones and desktops, has light and dark themes, and stays readable with JavaScript turned off. Animations respect the reduced motion setting.

## Built with

- [Next.js 16](https://nextjs.org) (App Router and Server Actions) and React 19
- TypeScript
- Tailwind CSS 3
- Framer Motion for the menu highlight, and CSS for the other animations
- Resend and React Email for the contact form
- Inter, self-hosted through Fontsource

## Run it locally

You need Node.js 20.9 or later.

```bash
git clone https://github.com/Eslam-Mohamed78/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Contact form

The site runs without any setup, but the contact form needs a [Resend](https://resend.com) API key. Create a `.env.local` file in the project root:

```bash
RESEND_API_KEY=your_key_here
```

Git ignores this file, so the key stays on your machine. If you reuse this code, change the recipient address in `actions/sendEmail.ts`. The form sends from Resend's shared test address, which only delivers to the email address of your own Resend account. To send anywhere else, verify a domain in Resend and update the `from` address.

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site for production |
| `npm run start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

## Where things are

| Path | Contents |
| --- | --- |
| `lib/data.ts` | Links, experience, projects, skills and education |
| `components/` | Page sections, including the project diagrams |
| `actions/sendEmail.ts` | Validates the contact form and sends the message |
| `email/` | The email template |
| `app/` | Page, layout, global styles, sitemap and robots file |

Most text updates only need a change in `lib/data.ts`. The introduction and About text are in `components/intro.tsx` and `components/about.tsx`.

## Deployment

The site is hosted on Vercel. Set `RESEND_API_KEY` in the Vercel project settings, or the contact form will show an error.
