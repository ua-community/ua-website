# User & Agents city event websites

The main community site and the event pages share the same Next.js project and branding.

## Bengaluru

The first city page is generated at `/events/bengaluru`, using the content in
`app/events/data.ts`. The page includes the venue, registration, CFP, program
placeholder, afterparty, sponsors, partners, recording notice, and code of conduct.

Registration stays on Luma. The Luma event page is the source of truth for logistics.

## Add another chapter

1. Add a new `CityEvent` entry to `cityEvents` in `app/events/data.ts`.
2. Provide confirmed date, venue, registration links, and approved sponsors/partners.
3. Add speakers and sessions only after those details are public.
4. Choose `sectionOrder` and omit `afterparty` if it does not apply.
5. Run `npm ci && npm run build`. Next.js statically exports each city route.
6. Configure the new city's domain to serve its event page as the homepage.

Do not publish empty placeholder events for other cities.

## Host a chapter at a city subdomain

The current repository is exported as static files and deployed on GitHub Pages.
The city route alone does **not** configure the DNS or hosting for a separate subdomain.

For a dedicated city deployment, use the same repository and build it with
`NEXT_PUBLIC_EVENT_CITY=<city-slug>`. In that build, `app/page.tsx` renders the
city event at `/`, while the normal community build (without this variable)
continues to show the community homepage.

Set `NEXT_PUBLIC_SITE_URL` to the corresponding `https://<city>.userandagents.org`
when deploying a separate city build. Configure that hostname in the hosting
provider and DNS. The Next static export remains compatible with static hosting.

For Bengaluru: `NEXT_PUBLIC_EVENT_CITY=bengaluru` and
`NEXT_PUBLIC_SITE_URL=https://bengaluru.userandagents.org`.

## Editing

- Event content: `app/events/data.ts`
- Reusable components: `app/events/EventWebsite.tsx`
- Visual styles: `app/events/events.css`
- City SEO / event schema: `app/events/[city]/page.tsx` and `EventWebsite.tsx`
- City OG images: `app/events/[city]/opengraph-image.tsx`

Keep the audience-facing content grounded in publicly confirmed event details.
