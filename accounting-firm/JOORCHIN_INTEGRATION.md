# Joorchin Destination Integration — Tara Ledger Advisors

## Plugins (`joorchin/plugins.json`)

- **`forms`** (`@/api/plugins/forms`):
  - General Inquiry tab on `/contact` calls `submitContactMessage({ name, email, phone, subject, message })` -> `POST plugins/forms/messages`.
  - Consultation Request tab on `/contact` persists a structured `engagementrequest` record and additionally sends a copy to `submitForm("consultation", ...)` when the custom form slug is enabled.
- **`contact-info`** (`@/api/plugins/contact-info`):
  - `ContactChannels` renders live phone, email, address, office hours, and social links on `/contact` and the site footer using `useContactInfo()`. No office contact details are hard-coded in source files.
- **`auth`** (`@/api/plugins/auth`):
  - `/dashboard` uses site-staff OTP authentication (`requestAdminOtp` / `verifyAdminOtp` with `SITE_ADMIN_LOGIN_PATH`) so authorized staff can review consultation requests and manage published content across all collections. Visitor pages never mount staff login forms.

## Data Models (`joorchin/models.json`)

All collections support bilingual English and Persian fields (`*En` / `*Fa`) with indexed `slug` and `sortOrder` fields and explicit `permissions` + `publicRead.where: { published: true }`:

1. **`engagementrequest`** — Public create-only consultation intake (`clientName`, `email`, `phone`, `company`, `service`, `preferredDate`, `message`, `status`). Visitor reads, updates, and deletes are denied (`authenticated` staff only).
2. **`service`** — Accounting & advisory practices (`slug`, `titleEn/Fa`, `category`, `summaryEn/Fa`, `descriptionEn/Fa`, `deliverablesEn/Fa`, `benefitsEn/Fa`, `idealForEn/Fa`, `turnaroundEn/Fa`, `startingPriceUsd`, `imageKey`, `featured`, `published`, `sortOrder`).
3. **`team_member`** — Advisor directory (`slug`, `nameEn/Fa`, `roleEn/Fa`, `specialty`, `credentials`, `experienceYears`, `languagesEn/Fa`, `educationEn/Fa`, `bioEn/Fa`, `imageKey`, `featured`, `published`, `sortOrder`).
4. **`testimonial`** — Client stories & structured case outcomes (`clientNameEn/Fa`, `roleEn/Fa`, `companyEn/Fa`, `industry`, `quoteEn/Fa`, `outcomeMetricEn/Fa`, `caseChallengeEn/Fa`, `caseResultEn/Fa`, `serviceSlug`, `featured`, `published`, `sortOrder`).
5. **`article_category`** — Insight taxonomy (`slug`, `nameEn/Fa`, `descriptionEn/Fa`, `published`, `sortOrder`).
6. **`article`** — Long-form financial briefings (`slug`, `titleEn/Fa`, `excerptEn/Fa`, `bodyEn/Fa` supporting `## ` headings for auto-generated Table of Contents, `categorySlug`, `authorNameEn/Fa`, `authorRoleEn/Fa`, `publishedDate`, `readingMinutes`, `imageKey`, `featured`, `published`).
7. **`faq_item`** — Categorized client FAQ knowledge base (`questionEn/Fa`, `answerEn/Fa`, `category`, `serviceSlug`, `featured`, `published`, `sortOrder`).
8. **`firm_metric`** — Practice statistics and professional credentials (`labelEn/Fa`, `valueEn/Fa`, `contextEn/Fa`, `category`, `published`, `sortOrder`).

## Managed Assets (`joorchin/assets.json`)

All editorial photography is declared in `joorchin/assets.json` (`hero`, `aboutStudio`, `card0`, `card1`, `card2`, `serviceAudit`, `teamTara`, `teamDaniel`, `teamLeila`, `teamArman`, `sample`) and resolved exclusively through `image(key)` from `@/lib/images` (via `managedImage` in `src/site/prose.js`).

## Governance & Production Checklist

- Public forms require explicit consent, prevent duplicate in-flight submissions, warn visitors never to submit tax IDs, banking credentials, or financial documents through web forms, and acknowledge only real SDK-persisted responses.
- All site articles and service summaries are general educational information; formal accounting and tax advice is provided strictly under a signed engagement letter.
- Before production launch in a destination Joorchin app:
  1. Import the bundle or source into the target Joorchin app (`VITE_APP_ID` is injected automatically by the platform).
  2. Configure firm phone, email, address, hours, and social channels in the **Contact Info** plugin.
  3. Populate and publish real firm records across the 8 collections via Studio Data or `/dashboard` (staff sign-in).
  4. Verify permissions and test live submission persistence on the hosted app.
