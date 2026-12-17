# Callback landing page update

All Book a Call buttons open the callback form until brand.links.calendar is set to a verified scheduling URL. Requests appear in applications under callback with Name, Phone, Email and Best time. Review them manually to confirm times. No notifications or bookings are sent by default. Older product modules remain in source only.

# The Unlocked Agency launch guide

## Brand and content

Edit app/brand.ts. The shared name, artwork paths, palette, founder, method, products, scope lists, prices, timelines and links live there. Supply HTTPS links only. Replace the wordmark and double slash art in public when changing visual identity. The service illustration is a generated editorial composite, not a customer project. Replace it with approved job photos for documentary use. Add a real founder photograph under public and set portrait. Add studies only with verified title, story and link. The empty list renders nothing. Approve the first-person founder copy and final scope before public launch.

## Applications

The site accepts applications and inquiries through POST /api/apply. The DB binding uses the applications table created by drizzle/0000_applications.sql. View it in the Sites database panel. There is no public lead list. Each record contains an ID, interest, submission time, email, JSON answers with consent flags and sync status. The same request ID is inserted once. Do not treat saving as a booking, purchase or enrollment. Assign an owner to review submissions, establish a retention schedule and add the business privacy policy URL in links.privacy before promotion. Add bot protection and rate limits before opening public intake at scale.

## GoHighLevel

No external transmission occurs with the default settings. In the hosting environment set GHL_INTAKE_URL to an approved HTTPS intake adapter and GHL_INTAKE_TOKEN to its private bearer secret. Keep both outside client code and source control. Never put a private GoHighLevel API token in the public link configuration.

The server sends JSON containing id, interest (ownership, managed, blueprint or crm), answers keyed by the labels in app/fields.ts, consent, smsOptIn and emailMarketingOptIn. Configure the receiving adapter to verify the bearer token, deduplicate on id, upsert by email and normalized phone, map qualification fields and select the correct pipeline by interest. Accept contact-only requests without a phone number. Return 2xx after acceptance. A delivered status confirms endpoint acceptance only. Failed pushes are pending for manual review. Local rows have not been forwarded. No automated replay runs. Test with a synthetic record in a staging account.

The form covers responding to the inquiry only. Both marketing opt-in flags are false. Before enabling email campaigns or SMS onboarding, configure separate affirmative channel consent, sender identities, opt-out handling and workflow filters in the destination. Never enroll an inquiry as a paying member. Trigger fulfillment and transactional onboarding only from verified purchase events. Disable duplicate triggers before testing.

## Commercial settings

Set links.calendar for post-application scheduling and links.login for the real member portal. Configure checkout per offer and links.crmCheckout for subscriptions. Without these links the site records inquiries, offers a preview and states that member access is unavailable. Only enable the program checkout if applicants may proceed immediately after submission. Keep it blank when approval is required. Set price and timeline fields only after sign-off. Define account access, asset transfers, licenses, cancellation, exports and support in each agreement.

The Blueprint section is a preview. Progress stays in browser storage. The sample CRM and workflow do not send messages or change live records. Replace sample material with the paid portal through the login link. Set social imagery and recheck link previews after any custom domain change. Verify the private deployment before separately changing its audience.

## Testimonials

The /testimonials page saves submissions in the testimonials table. Review identity and publication rights before displaying any feedback. Only records with permission and approved both set to 1 are displayed. Use a reviewed server-side database update by submission ID for approval. Set approved back to 0 to withdraw. Never publish email addresses. Unchecked submissions are private. No public approval endpoint exists.
