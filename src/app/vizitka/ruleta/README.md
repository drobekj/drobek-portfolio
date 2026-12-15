# Private roulette — configuration and initial import

No authentic thoughts are committed. The initial JSON in the user's Library was verified to contain 15 records, IDs 1–15. The admin import accepts the original JSON directly; it is assigned once and stored in private Blob at vizitka/roulette-state.json. No automatic reinitialization. Subsequent mutations are ETag-conditional; deletions release numbers; existing assignments survive mode B. Reads bypass CDN cache. Only current spin is sent to visitors; wheel colors are public.

## Before enabling roulette
1. Create a **private** Blob store (not public), connect to the portfolio project for Preview. Connector creation returned HTTP 403. Use a dedicated store and configure VIZITKA_BLOB_READ_WRITE_TOKEN as a sensitive Preview variable, or the connected store's server credential. Never expose any token in NEXT_PUBLIC variables. Separate Preview and production stores until an explicit production release/migration.
2. Google Cloud OAuth client (Web application): authorized redirect URI = https://drobek-portfolio-git-feat-vizitka-layers-2-3-drobekjs-projects.vercel.app/vizitka/ruleta/auth/callback (verify actual alias). Add authorized test user as necessary. Configure Preview-only VIZITKA_AUTH_ORIGIN (exact HTTPS origin, no trailing slash), VIZITKA_GOOGLE_CLIENT_ID, VIZITKA_GOOGLE_CLIENT_SECRET, VIZITKA_SESSION_SECRET (random >=32 characters), VIZITKA_ADMIN_GOOGLE_SUB (immutable Google account subject ID, not email). Values go directly into Vercel sensitive environment settings, not repository or chat. No auth bypass or test login. OAuth validates state, PKCE, nonce, issuer, audience, expiry, signature against Google JWKS, verified email and exact sub. Session cookie is HttpOnly/Secure/SameSite=Lax and expires in 1 hour; server checks authorization on every admin request; mutations check exact origin.
3. Redeploy Preview. Open Ruleta > Správa, Google sign-in, import the original vizitka_autorske_myslenky(1).json. This is the only initialization path. Initial import is exclusive and no public seed is embedded. Test private access, allowed and rejected identities, concurrent edits, persistence after redeploy, all links and real-device interaction. Do not merge until complete.

## Backlog (2026-12-15)
- Replace the text dictation control with a microphone-only icon; retain accessible start/stop labels, active recording state, and keyboard support. Visual refinement deferred per owner request.

- Active microphone icon must visibly switch to a stop square or animated waveform during recording, including an accessible stop label and reduced-motion behavior.

## Aggregate wheel time
The single private state JSON now optionally reads `spinMs` (legacy files default to zero). Each accepted server draw increments it by the nominal animation time of 9000 ms (previously 3300 ms; historical totals remain unchanged), not visitor dwell time or measured client rendering. No visitor IDs or individual draw history. Admin content revision excludes the counter; both writers retain conditional Blob writes using canonical head metadata and bounded retry. The counter starts at zero when first deployed; historical spins cannot be reconstructed.

## 2026-12-15 follow-up
Deletion uses an explicit in-page two-step confirmation instead of native confirm(), which may be suppressed in embedded/fullscreen contexts. This is a suspected UI cause, not a confirmed backend defect. Delete feedback appears beside the control; other drafts remain intact. Wheel rotation, orbit, bounce and aggregate increment use 9 seconds. Reduced motion remains instant.
