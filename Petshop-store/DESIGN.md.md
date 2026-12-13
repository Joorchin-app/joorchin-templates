# Design System — PetiPaw (پتی‌پا)

This document serves as the comprehensive UI/UX design specification for the **PetiPaw (پتی‌پا)** Iranian online pet food & accessories landing page.

---

## 1. Visual Identity & Color Palette

The aesthetic follows a **Friendly & Playful Minimal** style, utilizing a warm cream canvas paired with soft orange and sage green accents:

| Token Name | Hex Code | UI Usage |
| :--- | :--- | :--- |
| **Primary Background (Cream 100)** | `#FBF8F3` | Main page `body` background for a warm, welcoming feel |
| **Light Cream (Cream 50)** | `#FDFBF8` | Inner card containers and cart summary background |
| **Secondary Cream (Cream 200)** | `#F5EFE6` | Subtle hover states and secondary containers |
| **Divider / Border (Cream 300)** | `#EBE0D0` | Card borders (`1px solid`) and horizontal dividers |
| **Brand Orange (Primary CTA)** | `#F39237` | Primary CTA buttons, discount badges, paw icons, active tabs |
| **Orange Dark** | `#E07D22` | Hover state for primary orange CTA buttons |
| **Orange Light** | `#FDE8D3` | Icon containers, subtle badges, and hero radial glow |
| **Brand Sage** | `#4D6B62` | Top announcement bar, prices, and PetBox subscription banner |
| **Sage Dark** | `#385049` | Gradient end for PetBox banner and dark button hover states |
| **Forest Green (Promo Banner)** | `#2C4425` | Background overlay for the 50% Special Offer banner |
| **Brand Ink (Primary Text)** | `#262320` | Headings and primary copy (softer contrast than pure black) |
| **Brand Muted (Secondary Text)** | `#6E6860` | Subtitles, strikethrough prices, and card metadata |

---

## 2. Typography

- **Primary Font Family:** `Vazirmatn` (Google Fonts) with Right-to-Left layout (`dir="rtl"`).
- **Hero Heading (H1):** Weight `900 (Black)`, size `36px` (mobile) to `60px` (desktop), line-height `1.2`.
- **Section Headings (H2):** Weight `900 (Black)`, size `24px` to `30px`, flanked by two golden paw icons (`🐾`).
- **Product Card Titles (H3):** Weight `900 (Black)`, size `14px` to `16px`.
- **Body & Descriptions:** Weight `400` to `500`, size `12px` to `14px`.
- **Numbers & Currency:** All numerals must be formatted in Persian digits (`۱۲۳۴۵۶۷۸۹۰`) followed by `تومان` (Toman).

---

## 3. Shapes, Radii & Elevation

- **Buttons & Search Inputs:** Full pill shape (`rounded-full` / `9999px`) to convey softness and playfulness.
- **Product & Testimonial Cards:** Extra-rounded corners (`rounded-3xl` / `24px`) with a `1px solid #EBE0D0` border.
- **Hero & Promotional Banners:** Large rounded corners (`2rem` to `2.5rem` / `32px` to `40px`).
- **Shadows:**
  - `shadow-soft`: `0 10px 30px -5px rgba(38, 35, 32, 0.05)`
  - `shadow-card`: `0 8px 24px -4px rgba(243, 146, 55, 0.08)`
  - `shadow-glow`: `0 12px 28px -6px rgba(243, 146, 55, 0.35)` (applied to primary orange CTA buttons)

---

## 4. Landing Page Architecture (12 Sections)

1. **Top Announcement Bar + Sticky Header:** PetCare logo, 6-item navigation menu, live search input with instant dropdown, wishlist icon with counter, cart icon with badge, and Login/Register CTA button.
2. **Hero Section:** Warm radial orange-gold aura (`hero-warm-bg`), subtle line-art doodles (heart, paw, bone) in the background, headline `"سلام دوست پشمالو!"`, pill CTA button `"← خرید کنید"`, and side-by-side dog & cat photo with two floating trust badges.
3. **Visual Category Circles:** 6 circular category thumbnails with white/cream borders inside a floating card overlapping the bottom edge of the Hero section (Cat Food, Dog Food, Toys, Hygiene & Beds, Collars & Leashes, Bowls & Treats).
4. **Two-Column Promo Banner + 3 Trust Cards:** On the right (in RTL), 3 stacked white horizontal cards (Fast Delivery, Secure Payment, 24/7 Support); on the left, a wide forest-green banner featuring a Corgi photo, 50% discount headline, and a live countdown timer.
5. **Interactive "Smart Pet Food Finder":** 3-step selector (Pet Type, Age Group, Nutritional Goal) that dynamically updates a recommended food bundle with image, description, price, and direct "Add Bundle to Cart" button.
6. **Best Sellers Carousel / Grid:** Centered heading flanked by paw icons, quick filter tabs (All, Dog, Cat, Accessories), left/right carousel controls, and a 4-column responsive product card grid with wishlist toggle and Quick View modal.
7. **Monthly "PetBox" Subscription:** Sage-green gradient banner with an interactive toggle between `"پت‌باکس سگ"` (Dog PetBox) and `"پت‌باکس گربه"` (Cat PetBox), updating the box contents list and 20% discounted monthly pricing.
8. **Trusted Brands Strip:** 6 minimal brand cards (`ROYAL CANIN`, `JOSERA`, `REFLEX PLUS`, `GIMCAT`, `TRIXIE`, `BEAPHAR`).
9. **Customer Testimonials:** 3 review cards with circular avatars overlapping the top border of each card and 5-star ratings.
10. **Latest Health Magazine Articles:** 3 image cards where each article title sits inside a floating white pill container overlapping the bottom edge of the photo.
11. **Newsletter Subscription Banner:** Wide warm orange-gold banner with email/phone input, instant discount code reveal (`PETCARE15`), and a cute dog photo overlapping the top-left edge.
12. **4-Column Minimal Footer:** Brand bio & social links, quick links, customer support info, and trust badges.

---

## 5. Complete Image Assets URLs

All images are sourced from Unsplash with optimization parameters:

### Hero & Promotional Banners
- **Hero Main Image (Dog & Cat together):**
  `https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=950&q=85`
- **50% Special Offer Banner (Corgi on grass):**
  `https://images.unsplash.com/photo-1612536057832-2ff7ead58194?auto=format&fit=crop&w=1000&q=85`
- **Newsletter Banner (Cute dog with red bandana):**
  `https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=85`

### Products & Category Thumbnails
1. **Royal Canin Adult Dog Dry Food (and Dog Food Category):**
   `https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=500&q=80`
2. **Grain-Free Salmon Cat Dry Food (and Cat Food Category):**
   `https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=500&q=80`
3. **Colorful Dental Chew Ball Toy (and Toys Category):**
   `https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=500&q=80`
4. **Velvet Cloud Pet Bed (and Hygiene & Beds Category):**
   `https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=500&q=80`
5. **Handcrafted Leather Dog Collar (and Collars Category):**
   `https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=500&q=80`
6. **Ceramic Pet Bowl with Wooden Stand (and Bowls Category):**
   `https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=500&q=80`
7. **Chicken Protein Cat Stick Treats:**
   `https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=500&q=80`
8. **Hypoallergenic Oatmeal Pet Shampoo:**
   `https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=500&q=80`

### Customer Testimonial Avatars
- **Customer 1 (Sara Mohammadi):**
  `https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80`
- **Customer 2 (Amirhossein Rezaei):**
  `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80`
- **Customer 3 (Mahsa Karimi):**
  `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80`

### Health Magazine Article Covers
- **Article 1 (Guide to Choosing Dry Cat Food):**
  `https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80`
- **Article 2 (Reducing Dog Separation Anxiety with Puzzle Toys):**
  `https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80`
- **Article 3 (5 Golden Tips for Pet Dental & Coat Health):**
  `https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80`