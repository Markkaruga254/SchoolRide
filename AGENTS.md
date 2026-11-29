# SchoolRide Landing Site: Build Brief for the Coding Agent

## 1. What we are building
A conversion-focused, scroll-driven marketing site and waitlist for **SchoolRide** (placeholder name), a school transport platform connecting verified drivers with parents and schools. Pilot market: **Mombasa County, Kenya**. Primary goal: capture **parent waitlist signups** and build brand trust. Secondary: driver and school interest.

## 2. How we work (read this first)
- `prototype-v0.html` is the **starting point, not the final design**. It shows the intended structure, scroll behaviour and feel. Port it into a proper codebase and make it production-grade.
- More mockups will arrive in later rounds. **Mockups are the source of truth for look and layout.** When a mockup and this brief disagree, follow the mockup and tell me what changed.
- Work in small, reviewable steps (one section or behaviour per task). Do not redesign things nobody asked you to change.
- **Never invent facts**: no made-up statistics, testimonials, partners, prices or driver names. Use the placeholders listed in section 8.
- Keep colours, fonts, spacing and motion values in one place (design tokens) so refinements are quick.

## 3. Stack (default; tell me if you would change it)
Next.js (App Router) + TypeScript + Tailwind CSS. No heavy animation library: use IntersectionObserver, CSS transitions and a few small hooks. Fonts via `next/font` (Fraunces for headings, Inter for body). Deploy target: Vercel or similar. This mirrors the structure of our earlier Fahari project, so reuse its hook pattern.

## 4. Suggested structure
```
app/            layout.tsx, page.tsx, globals.css, api/waitlist/route.ts
components/     Header(ProgressBar, Nav), Hero(Scene), Strip, Problem,
                Journey(PhoneSim, StepCard), Safety(StatCounter, Pipeline),
                AudienceTabs, Faq, WaitlistForm, Footer
hooks/          useReveal, useScrollProgress, useCountUp, useActiveStep
lib/            journey.ts (typed step data), i18n.ts (EN/SW), tokens.ts, config.ts
```
Keep step data and translations as typed data, never HTML strings.

## 5. Page sections (in order)
1. **Header**: scroll progress bar with a bus icon travelling along it; floating pill nav with active-section highlight; "Join the waitlist" button.
2. **Hero**: Mombasa sunrise scene. Headline, subhead, short WhatsApp-number form, "I'm a driver" link. Scene is parallax: the sun rises and the bus drives across as the hero scrolls out.
3. **Strip**: marquee of benefit keywords.
4. **Problem**: three cards (unknown drivers, no updates, rigid plans), each with the old worry and the SchoolRide answer.
5. **Journey** (the signature interaction): a pinned phone beside five tall step cards that follow one school day: join, meet driver, pickup confirmed, arrived safely, pay with M-Pesa.
6. **Safety**: count-up stats and a verification pipeline that lights up stage by stage.
7. **Audience tabs**: Parents / Drivers / Schools, plus an EN / SW language toggle.
8. **FAQ**: accordion.
9. **Final waitlist form** and footer.
A **Schools and partners** section is planned but not yet designed; wait for its mockup.

## 6. Interaction specs (match these values unless a mockup says otherwise)
- **Active step**: the step card nearest the viewport centre drives the phone screen (IntersectionObserver `rootMargin: "-42% 0px -42% 0px"`). The phone is `position: sticky`. The five buttons under it scroll to the matching step. Phone content cross-fades (about 250 ms).
- **Reveal**: elements fade up 26px over 700 ms with an 80 ms stagger, capped at 320 ms, once per element.
- **Count-up**: triggers once at ~25% visibility, ~1300 ms, ease-out-cubic.
- **Pipeline**: stages activate sequentially (about 500 ms apart) when the section enters view; the connecting line fills over ~2.4 s.
- **Scroll progress**: set CSS variables `--pg` (page progress 0 to 1) and `--hp` (hero progress, clamped 0 to 1) via a rAF-throttled passive scroll listener. Drive the bus and parallax from these variables.
- **Mobile (<860px)**: the phone stays sticky at the top at a smaller size and the step cards scroll beneath it. Check this carefully on a real phone.
- **Reduced motion**: no animation; everything visible immediately; `scroll-behavior: auto`.
- **No-JS**: content must stay visible (reveal hiding only applies when JS is running).

## 7. Design tokens (starting palette; will be refined with the logo)
| Token | Light | Dark |
|---|---|---|
| bg | #FFF8F0 | #0C1A23 |
| ink | #0B2A3C | #F6EEE2 |
| card | #FFFFFF | #13262F |
| teal (primary) | #0F5C6E | #5CC2D3 |
| yellow (accent) | #FFC93C | #FFC93C |
| line | #EADCC9 | #25404C |
Support light and dark via `prefers-color-scheme`. Text on yellow is always `#0B2A3C`. Minimum touch target 44px; text contrast at least 4.5:1.

## 8. Placeholders (do not replace with invented content)
Brand name "SchoolRide" and logo; driver "Juma M." and child "Amani"; times; "KES [AMOUNT]"; "[Your school]"; FAQ pricing line "[Pricing to be confirmed before launch]"; "Founding families get priority routes" (offer to be confirmed); all phone-screen content is illustrative. Swahili strings are a first draft and need native review before launch.

## 9. Waitlist backend
- `POST /api/waitlist` with: WhatsApp number (required), estate, school, role (parent/driver/school), consent flag.
- Validate and normalise Kenyan phone numbers; reject duplicates politely; honeypot field and basic rate limiting.
- Store in a managed database (Supabase or Postgres). **Collect the minimum**: no child names or ages at waitlist stage.
- Include a clear consent line and privacy notice link; comply with Kenya's Data Protection Act.
- Return friendly success and error states; never expose stored data in the client.

## 10. Quality bar
- Fast on mobile data: lightweight scene (inline SVG or optimised assets), Lighthouse performance 90 or higher on mobile, no layout shift, lazy-load below the fold.
- Accessible: semantic HTML, labelled form fields, visible focus states, keyboard-operable tabs, FAQ and step buttons, `aria-hidden` on decorative SVG.
- SEO and sharing: title, description, Open Graph image, `lang` attribute, sitemap.
- Tests for the hooks and for the waitlist route validation.

## 11. Open decisions (blocked on the client)
Final name, logo and domain; colour refinement; commission and pricing copy; launch estates and partner schools; real driver and school photography; legal and privacy text.

## 12. Definition of done for each task
Matches the referenced mockup at mobile and desktop widths, works with reduced motion and without JS, passes lint, type-check and tests, and lists anything you assumed or changed.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
