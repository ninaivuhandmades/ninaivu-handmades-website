# Project memory

## Product intent & audience

- Business: "Ninaivu Handmades" — personalised gifts and photo frame business; tagline "Scan Your Memories ❤️".
- Core concept: physical photo frames that customers can scan to relive memories (future AR photo tracking + video playback, planned for stage two).
- Current stage: front-end demo only — no payments, paid APIs, or subscriptions; enquiry form is a local demo (no backend; possible WhatsApp/email integration later).
- Audience: customers ordering handmade keepsakes (e.g., wedding frames, keepsake boxes); mobile-heavy usage expected.

## Brand personality & voice

- Warm, sentimental, handcrafted/artisan feel; emotion-forward (memory, love, heritage).
- Friendly, personal tone (e.g., demo form confirmation phrased warmly).

## Visual design & UX direction

- Palette: elegant cream/beige/brown theme throughout.
- Typography: serif headings; classic, elegant look.
- Homepage structure (v1): hero with brand name + tagline (animated beating heart), "Experience AR" button, product collections grid (6 items: wedding frames, embroidered wood frames, keepsake/heritage boxes), "How Photo Scanning Works" (4 illustrated steps + photo strip), story, testimonials, contact/enquiry section.
- AR teaser: modal with phone mock-up, animated scanning effect, "Memory recognised — playing…" label — placeholder for real AR in stage two.
- Interactions: scroll-in reveal animations, product hover effects, smooth scrolling, sticky header effect.
- Mobile-first responsiveness: hamburger menu, responsive grids; accessibility validated (build passes).
- Icons/logos: lucide-react per `.bolt/prompt`.

## Decisions, constraints & rationale

- Built as plain HTML/CSS/JS files in `public/` so the owner can easily edit without React knowledge; app shell serves the static site for preview.
- Real stock photos fetched for products (no local assets in repo).
- No payment gateways, paid APIs, or subscriptions — business constraint.
- Framework note: project is Vite + React scaffold (see `.bolt/prompt` for JSX/Tailwind/alias conventions), but current site is intentionally static files.

## Open questions & assumptions

- Stage two roadmap: real AR photo tracking + video playback to replace the modal teaser.
- Enquiry form currently does not send anywhere — backend/WhatsApp/email integration undecided.
- Assumed product lineup and testimonials are placeholder/demo content pending real inventory from owner.