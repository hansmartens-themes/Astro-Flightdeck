---
name: connect-forms
description: Make this site's contact form and newsletter signup deliver, through Resend (already built in) or the user's own endpoint, with secrets in astro:env, keeping the newsletter double opt-in and the privacy page in step. Use when asked to make the contact form send email, connect the newsletter signup, set up Resend or form delivery, switch to another provider, or when a form says it couldn't send.
---

# Connect the forms

**First, read the Project notes in `AGENTS.md`.** They describe this theme's own conventions and take priority over the examples here.

`ContactForm` and `NewsletterForm` submit to the `contact` and `newsletter` Actions in `src/actions/index.ts`. The delivery is already written. Each Action, after the rate limit (`src/lib/rate-limit.ts`) and the honeypot:

1. With `RESEND_API_KEY` set, sends through Resend (`src/lib/resend.ts`, with `fetch`, no SDK). The contact form mails `email` in `src/config/site.config.ts`, with the visitor's address as reply-to. The newsletter is double opt-in: the signup mails a link to `/newsletter/`, signed and valid for three days (`src/lib/newsletter.ts`), and only the click adds the address to Resend's contacts (`src/pages/api/newsletter.ts`).
2. Otherwise, with `CONTACT_FORM_ENDPOINT` or `NEWSLETTER_ENDPOINT` set, forwards each submission as JSON (`{ name, email, subject, message }` or `{ email }`) through `postJson` in `src/lib/form-delivery.ts`, with `NEWSLETTER_API_KEY` as a Bearer token when set. A newsletter sent this way is single opt-in unless the endpoint confirms the address itself.
3. With neither, a live site refuses the submission and the form shows its error; in development it logs the submission and drops it.

So connecting the forms is mostly setting variables.

## 1. Choose the route

Ask the user which they use. If they have no preference, use Resend.

- **Resend:** step 2.
- **A webhook or form service** (Zapier, Make, Formspree, a serverless function): set `CONTACT_FORM_ENDPOINT` and `NEWSLETTER_ENDPOINT` in `.env` and on the host, then go to step 4.
- **Another provider** (Postmark, a newsletter service): step 3.

## 2. Set up Resend

The variables are declared in `env.schema` in `astro.config.mjs` and described in `.env.example`:

| Variable | What it is |
|----------|------------|
| `RESEND_API_KEY` | The Resend key. Without it, Resend isn't used. |
| `RESEND_FROM_EMAIL` | The sender, on a domain verified in Resend. Without it, `email` in `site.config.ts`, which must then be on that domain. |
| `RESEND_SEGMENT_ID` | Optional: the segment confirmed subscribers go into. |

- Set `email` in `site.config.ts` to the address that should receive contact messages.
- Set `SITE_URL` to the site's real address: the confirmation link is built from it.
- Put the values in `.env` locally, which git ignores, and in the host's environment settings for production. Never write a real key into a file that's committed, such as `.env.example`.
- Resend only sends from a verified domain; `onboarding@resend.dev` only delivers to the Resend account owner's own address, which is fine for a first test.

## 3. Use another provider

Replace the calls in `src/lib/resend.ts` (`sendContactMail`, `sendConfirmation`, `addContact`), or the branch in the Actions, with the provider's API, and keep everything around them:

- Call providers with `fetch`, not their Node SDKs, so it runs on every host (Node, Vercel, Netlify, Cloudflare). Read the provider's current API reference for the endpoint and body; don't guess field names.
- Declare new secrets in `env.schema` in `astro.config.mjs` as `envField.string({ context: 'server', access: 'secret', optional: true })`, import them from `astro:env/server`, and document them in `.env.example` with a placeholder value.
- Keep the honeypot check first, and keep `honeypot` (contact) and `website` (newsletter) optional in `src/lib/forms.ts`: a validation error would tell a bot which field gave it away.
- Throw an `ActionError` whenever delivery fails (`deliver()` in the Actions does it for a thrown `DeliveryError`), and keep the refusal when nothing is set up. Never return `{ success: true }` for a message that wasn't delivered.
- Send contact messages to the site's owner with the visitor in reply-to, never to the visitor's address, or the form becomes an open relay.
- Keep the newsletter double opt-in: an address goes on a list only after its owner clicks the link.
- Log the status with `console.error`, never the key or the visitor's message.

## 4. Send a real message

Validation and type checks don't prove delivery. Before you report a form as working, send a real submission.

1. If no key or endpoint is available in `.env` or the environment, **stop and ask the user for one**, along with the addresses. Don't invent a key, mock the provider, or report the form as working without a real send. Tell the user which variables to set and where.
2. Start the dev server with `pnpm dev:bg` and get the port from `pnpm astro dev status`.
3. Submit the form in the browser, or post to the Action directly. `checkOrigin` is on, so send an `Origin` header:

   ```sh
   curl -i -X POST "http://localhost:4321/_actions/contact" \
     -H "Origin: http://localhost:4321" \
     -F name="Delivery test" -F email="you@example.com" \
     -F message="Testing the contact form delivery."
   ```

   Use the real port in both places, and post to `/_actions/newsletter` with only `-F email=…` for the newsletter, then click the link in the email.
4. Expect HTTP 200. Then confirm with the user, or in the provider's dashboard or logs, that the email arrived or the contact was added. A 200 alone only proves the handler didn't throw.
5. Unset the key, or set an invalid one, and check that the form now shows an error instead of success.

## 5. Keep the privacy page in step

`src/i18n/privacy/<language>.astro` says what the site does with personal data, including Resend as the processor. If the provider, what's kept or for how long changes, change the text in every language file.

## 6. Check your work

1. Run `pnpm validate`.
2. Run `pnpm build && pnpm test:e2e` for the axe, CSP and form checks. `playwright.config.ts` starts a stand-in endpoint and sets `CONTACT_FORM_ENDPOINT` and `NEWSLETTER_ENDPOINT` to it, so the form tests deliver there and no email is sent. If `RESEND_API_KEY` is set in the shell that runs the tests, Resend is used first and every run sends real email: unset it for the test run. If Playwright has no browser, run `npx playwright install chromium`.
3. Tell the user which variables production needs, and that the forms only deliver once those are set on the host.
