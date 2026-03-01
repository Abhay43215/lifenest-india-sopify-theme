# LifeNest India – Ultra Premium Dark Shopify Theme

Premium smart lifestyle brand theme: **dark luxury**, glassmorphism, gradient accents, and conversion-focused sections. Built for Shopify Online Store 2.0.

## Brand

- **Tagline:** Upgrade Your Everyday Life  
- **Look:** Ultra premium dark, minimal, futuristic  
- **Colors:** Primary `#0B0F19`, secondary `#111827`, accent gradient `#00E5A8` → `#00C2FF`  
- **Fonts:** Poppins (headings), Inter (body) – configurable in Theme settings  

## Features

- **Homepage:** Hero (optional typing), featured product, category grid, Why Choose LifeNest, reviews slider, newsletter  
- **Product page:** Two-column layout, image gallery with thumbs, sticky add to cart, Buy Now, trust badges, stock note, description, optional FAQs, related products (same collection)  
- **Collection/Shop:** Grid, pagination  
- **Pages:** About, Contact (form), Track Order (form placeholder), generic page (e.g. policies)  
- **Cart:** Drawer + cart page template  
- **UI:** Glass cards, gradient CTAs, fade-in on scroll, mobile menu, header/footer  

## Theme structure

- `config/` – `settings_schema.json`, `settings_data.json`  
- `layout/theme.liquid` – main layout, CSS variables, fonts  
- `sections/` – header, footer, announcement bar, cart drawer, hero, featured product, category showcase, why-choose, reviews, newsletter, main-product, main-collection, main-page, main-contact, main-track-order, main-cart  
- `snippets/` – `head-styles.liquid`, `head-scripts.liquid`, `logo-svg.liquid`  
- `templates/` – `index.json`, `product.json`, `collection.json`, `page.json`, `page.about.json`, `page.contact.json`, `page.track-order.json`, `cart.json`  
- `assets/` – base + section/component CSS, global.js, theme.js, hero-typing.js, product-form.js, product-gallery.js, cart-drawer.css  
- `locales/en.default.json` – default strings  

## Upload to Shopify

1. Zip the theme folder (all files inside **LifeNest India**; the root of the zip must contain `config`, `layout`, `sections`, etc.).  
2. In **Shopify Admin** → **Online Store** → **Themes** → **Add theme** → **Upload zip file**.  
3. After upload, **Customize** to set:  
   - Logo (or use built-in SVG wordmark)  
   - Colors & typography (Theme settings)  
   - Homepage: pick a **Featured product**, add category blocks with collections, edit hero/reviews/newsletter  
   - Navigation: create **Main menu** and **Footer** in **Navigation**.  
4. Add pages: **About**, **Contact**, **Track Order** (and assign the corresponding templates if you use the JSON templates).  
5. Policy pages (Privacy, Refund, Terms) use the default **page** template and your policy content.  

## Payment & currency

- Theme is **payment-agnostic**. Enable **Razorpay**, **Cashfree**, **COD**, etc. in **Settings** → **Payments**.  
- **Currency:** Set **INR** in **Settings** → **Markets / Currency**.  

## Logo

- Inline SVG in `snippets/logo-svg.liquid`: circular emblem with house + upward arrow, gradient `#00E5A8`–`#00C2FF`.  
- You can replace with your own logo in **Theme settings** → **Logo** (image upload).  

## Optional

- **Discount popup:** Use a Shopify app (e.g. discount/popup app) and add its block in the theme editor.  
- **Track order:** Form in `main-track-order` is a placeholder; point the form action to your tracking app or page.  
- **Product FAQs:** Enable “Show FAQs” and use product metafield `custom.faq` (e.g. metaobject or rich text).  

You can upload the zip from the **LifeNest India** folder as-is to get a deploy-ready, ultra-premium dark theme.
