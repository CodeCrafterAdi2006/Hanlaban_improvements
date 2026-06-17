# Hanlaban Store Improvements — CRO Theme Optimization
<img width="1917" height="875" alt="image" src="https://github.com/user-attachments/assets/a8b4d12b-7a67-493f-8f95-ff50415086af" />


This repository houses the custom storefront theme optimization and Conversion Rate Optimization (CRO) enhancements for **[Hanlaban](https://hanlaban.com/)**, an editorial-style e-commerce storefront.

The primary objective of these updates is to maximize mobile and desktop conversion rates by reducing interface friction, building trust, and streamline shopping pathways.

---

## 🛠️ Key Improvements & Features

### 1. Stateful Hover/Touch Toggle (Mobile-First UX)
*   **Problem**: Standard CSS-based hovers trigger double-tap requirements on touchscreens, forcing mobile users to tap a product card twice to navigate.
*   **Solution**: Replaced CSS hovers with a JavaScript active-card state tracker. 
    *   **On Desktop**: Hovering a card swaps the preview to the secondary variant image, remaining static when the mouse leaves. Hovering another card reverts the previous card.
    *   **On Mobile**: Dragging or scrolling over a card swaps the preview image cleanly without blocking touch interaction. A single, direct tap triggers instant navigation to the product page.
*   **Files**: `assets/theme-fixes.js`, `assets/theme-fixes.css`, `assets/theme.css`

### 2. Native AJAX Quick Shop (Side-Drawer & Bottom Sheet)
*   **Features**: Adds variant sizes selection and direct "Add to Cart" capability directly from the collection grid.
    *   **Desktop**: Opens a sliding right-hand side panel.
    *   **Mobile**: Opens a native sliding bottom-sheet menu with rounded corners.
    *   **Speed**: Fetches pre-rendered HTML from a custom Liquid template (`?view=quick-shop`) rather than heavy JavaScript frameworks, keeping loading times minimal.
*   **Files**: `templates/product.quick-shop.liquid`, `snippets/product-card.liquid`, `assets/theme.js`

### 3. Native Product Reviews & Buyer Verification
*   **Features**: 
    *   Interactive rating metric bars.
    *   Review submissions routed via Shopify's native contact form (completely free of monthly SaaS subscription app fees).
    *   Dynamic verified buyer tagging: searches customer history (`customer.orders` up to 20) to automatically verify and tag customer submissions.
    *   Manual curated reviews blocks upload configuration in Customizer.
*   **Files**: `sections/product-reviews.liquid`, `templates/product.liquid`

### 4. Customizable Mega Menu & Mobile Accordions
*   **Desktop**: Visual collection preview card grid triggerable dynamically based on navigation titles.
*   **Mobile**: Navigation drawer links collapsible into lightweight, native HTML5 `<details>` accordions to simplify category discovery.
*   **Files**: `sections/header.liquid`, `assets/theme-fixes.css`

### 5. Collection Pagination & Routing Fixes
*   **Bug Resolved**: Combined separate pagination scopes into a single wrapper context, restoring normal collection filtering and page-to-page navigation.
*   **Files**: `sections/collection-products.liquid`

---

## 🚀 Local Development & Deployment

### 1. Prerequisites
Ensure you have the Shopify CLI installed:
```bash
npm install -g @shopify/cli
```

### 2. Run Locally
Log in to your Shopify partner account/store and preview changes:
```bash
shopify theme dev --store=hanlaban.myshopify.com
```

### 3. Deploy/Push Theme
To push the changes as a draft theme to the store:
```bash
shopify theme push
```

---

## 🔒 Security Notice
Sensitive merchant configurations and custom email lists (`config/settings_data.json`) are excluded from this repository via `.gitignore` to prevent exposure in public version control. It is recommended to keep this repository set to **Private** on GitHub.
