# Jamuna Musicals — Website Redesign

A responsive catalogue and enquiry website for **Jamuna Musicals**, a musical instrument business in Sector 27, Chandigarh, established in 1936. The project redesigns the business's existing web presence with an emphasis on easier product discovery, clear navigation and convenient communication with the shop.

The website is a web development coursework project for the BBA in Digital Business and Entrepreneurship programme at IIM Bangalore. It is built using HTML, CSS and JavaScript, without a framework or a backend.

## Contents

- [Business context](#business-context)
- [Project objectives](#project-objectives)
- [Website features](#website-features)
- [Design and usability](#design-and-usability)
- [Technology stack](#technology-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [How the website works](#how-the-website-works)
- [Accessibility and performance](#accessibility-and-performance)
- [Testing](#testing)
- [Deployment on GitHub Pages](#deployment-on-github-pages)
- [Maintenance and future improvements](#maintenance-and-future-improvements)
- [Image credits and usage](#image-credits-and-usage)
- [Contact and references](#contact-and-references)

## Business context

Jamuna Musicals sells Indian classical and contemporary musical instruments, including harmoniums, tabla, guitars, keyboards and other percussion instruments. Its customers include beginners buying their first instrument, students, music teachers, experienced musicians and people looking for a particular instrument or model.

The redesign complements the existing online shop rather than replacing its full e-commerce functionality. It provides a focused selection of products and directs customers to the business's existing sales and communication channels. Customers can browse the featured instruments, save products for later, ask for current prices and availability, or find directions to the Chandigarh showroom.

## Project objectives

- Present the business and its instrument range in a clear and credible manner.
- Make it easy to find instruments by category, model or keyword.
- Improve the browsing experience on mobile phones, tablets and desktop computers.
- Reduce the steps required to enquire about one or more products.
- Preserve the original Jamuna logo and use genuine product photography.
- Provide access to the existing online store, WhatsApp catalogue, contact information and showroom directions.
- Demonstrate practical application of semantic HTML, responsive CSS and JavaScript DOM manipulation.

## Website features

| Feature | Description |
| --- | --- |
| Homepage | Introduces the business, highlights harmoniums and offers direct links to the catalogue and showroom information. |
| Category shortcuts | Provides visual entry points for harmoniums, guitars, tabla, keyboards and other Indian instruments. |
| Featured catalogue | Displays 44 catalogue entries, with descriptions, usage guidance, specifications where verified, photographs and enquiry actions. |
| Search | Filters instruments by keywords in their names, descriptions and categories as the user types. |
| Category filters | Narrows the catalogue to harmoniums, guitars, keyboards or percussion. |
| Sorting | Displays products in featured order, alphabetical A–Z order or reverse alphabetical order. |
| Product details | Opens a modal with a larger photograph, instrument description and relevant actions. |
| Saved instruments | Lets customers add and remove items from a shortlist, with a count displayed in the header. |
| Persistent shortlist | Stores saved instrument IDs in the browser so the selection can survive a reload where local storage is available. |
| Product enquiries | Opens WhatsApp with a message containing the selected instrument name. |
| Combined enquiry | Prepares a single WhatsApp message listing all saved instruments. |
| Contact form | Collects the customer's name, instrument category and message, checks required inputs and opens WhatsApp with the completed text. |
| Business information | Provides the business's background, address, telephone number, email address and directions. |
| External resources | Connects visitors to the existing online store, WhatsApp catalogue and a musical performance on YouTube. |
| Mobile navigation | Offers a collapsible menu and layouts adapted to smaller screens. |

The featured catalogue is a representative selection, not a live inventory. Customers are encouraged to confirm prices, stock and product details with the shop before purchasing.

## Design and usability

The visual design is intended to feel like a genuine local musical instrument retailer rather than an unrelated brand concept. The original logo, product photography and simple language help maintain continuity with the established business.

### Colour and typography

| Colour | Hex value | Purpose |
| --- | --- | --- |
| Brick red | `#803328` | Main accent and primary actions |
| Charcoal | `#242321` | Headings and primary text |
| Warm off-white | `#F8F5EF` | Main background |
| Muted grey | `#625E58` | Secondary text |
| Soft border | `#E3DDD5` | Dividers and subtle boundaries |
| White | `#FFFFFF` | Cards and content surfaces |

The interface uses a restrained palette, consistent spacing, readable typography and clear visual hierarchy. Product images receive prominent placement, while buttons and links use consistent treatments to distinguish primary and secondary actions.

### Layout and customer journey

The page follows a single-page structure: introduction, instrument categories, featured products, business information and contact. Navigation links take visitors directly to the relevant sections. Category shortcuts lead to the filtered product catalogue, and product previews let users inspect an instrument without navigating away.

A typical customer journey is:

1. Visit the homepage and choose an instrument category.
2. Search or filter the catalogue to find relevant products.
3. Open the product details or save several instruments for comparison.
4. Enquire about the selected instruments through WhatsApp.
5. Confirm price and availability with the shop or visit the showroom.

The layout uses responsive grids and flexible content arrangements. On smaller screens, navigation collapses and product cards reorganise to fit the available space. Empty search results provide a clear way to reset filters rather than leaving the user at a dead end.

## Technology stack

| Technology | Use in this project |
| --- | --- |
| HTML5 | Page structure, semantic sections, navigation, forms and native dialogs. |
| CSS3 | Styling, Flexbox, Grid, responsive breakpoints, interaction states and visual hierarchy. |
| Vanilla JavaScript | Product rendering, search, filtering, sorting, events, dialogs, form handling and shortlist management. |
| Web Storage API | Local persistence of saved instrument IDs using `localStorage`. |
| WebP and PNG | Locally stored, optimised photographs and the original business logo. |
| WhatsApp click-to-chat | Transfers customer enquiries to the business's existing WhatsApp number. |
| GitHub Pages | Intended static website hosting platform. |

No npm packages, framework installation, API keys, database or build process are required.

## Project structure

```text
jamuna-musicals/
├── index.html                 # Page structure and contact information
├── styles.css                 # Styling and responsive layouts
├── script.js                  # Catalogue data and interactive behaviour
├── README.md                  # Documentation
└── assets/
    ├── jamuna-logo.png
    ├── harmonium-hero.webp
    ├── tabla-lifestyle.webp
    ├── blue-harmonium.webp
    ├── portable-harmonium.webp
    ├── tabla-set.webp
    ├── bayan.webp
    ├── dhol.webp
    ├── traditional-drum.webp
    ├── yamaha-f310.webp
    ├── yamaha-fs400.webp
    ├── yamaha-fs80c.webp
    ├── yamaha-psr-e483.webp
    └── yamaha-psr-i510.webp
```

All website assets are contained in the repository. The photographs are loaded using relative file paths rather than relying on external image URLs.

## Getting started

### Open locally

1. Download the repository as a ZIP file or extract the supplied website ZIP.
2. Keep `index.html`, `styles.css`, `script.js` and the `assets` directory together.
3. Open `index.html` in a recent version of Chrome, Edge, Firefox or Safari.

The website can be browsed without an internet connection. WhatsApp, the existing online store, Google Maps, YouTube and other external destinations require internet access.

### Run using a local server (optional)

A local server is useful for development and for testing browser storage consistently. If Python 3 is installed, open a terminal in the project directory and run:

```bash
python -m http.server 8000
```

On systems where the command is named `python3`, use `python3 -m http.server 8000` instead. Open <http://localhost:8000> in a browser. Press `Ctrl+C` in the terminal to stop the server.

Alternatively, open the folder in Visual Studio Code and use a local preview or Live Server extension.

## How the website works

### Catalogue data and rendering

The featured instruments are defined in the `items` array in `script.js`. Each record contains a unique ID, a name, an instrument type, a short description, a local image path, a destination URL and a flag indicating whether a direct online listing is available.

JavaScript generates the catalogue cards from this data. The `render()` function reads the current search query, selected category and sorting option; filters and sorts the array; and updates the visible product grid and result count.

Search is case-insensitive and supports multiple words. Category filters and the search query work together. The featured ordering preserves the order of the original product array. Category shortcuts clear the existing search query to make the selected category easier to explore.

### Product previews

The product details panel uses the native HTML `dialog` element. Selecting a card image, product name or details button populates the dialog with the corresponding photograph and description. Customers can save the product or open a product-specific enquiry. A direct store listing appears only when the corresponding product record includes one.

### Saved instruments

Saved products are represented by their unique IDs and stored under the `jamuna-saved` key in `localStorage`. The header count and save buttons are updated as items are added or removed. The shortlist can be opened, edited or cleared at any time.

Saved instruments remain in the current browser only; they are not associated with a customer account or synchronised across devices. If browser storage is restricted, the selection can still work during the current page session.

### WhatsApp enquiries

The website constructs a `wa.me` URL using the business's telephone number and an encoded message. `encodeURIComponent()` is used to preserve spaces, line breaks and other characters in the message.

An individual enquiry includes the instrument's name. A shortlist enquiry includes the names of all saved products. The customer reviews and sends the message in WhatsApp; the website does not send it automatically.

### Contact form

The contact form asks for a name, an instrument category and a message. The name and message are required and limited to 80 and 500 characters respectively. A live character counter helps customers stay within the message limit. JavaScript also checks for inputs containing only whitespace.

On valid submission, the form opens WhatsApp with the entered information. The form does not store submissions in a database or email them to the business. No customer account, payment processing or checkout is implemented.

## Accessibility and performance

The implementation incorporates the following measures:

- Semantic landmarks and a logical heading hierarchy.
- A skip-to-content link for keyboard navigation.
- Descriptive image alternatives and labelled form fields.
- Visible keyboard focus states and accessible names for interactive controls.
- State indicators for category filters, save buttons and the mobile menu.
- Live announcements for search results and shortlist updates.
- Native dialogs that support keyboard interaction and closing with Escape.
- Reduced-motion styles for users who prefer fewer animations.
- Responsive grids, flexible layouts and controls adapted to small screens.
- Locally stored WebP photographs, explicit dimensions on key images and lazy loading of non-critical photographs.
- No external CSS or JavaScript framework required for the interface.

These measures improve usability but do not constitute a formal accessibility certification or comprehensive WCAG audit.

## Testing

The project was checked in Chromium at viewport widths of 320, 390, 768, 1024 and 1440 pixels. The checks included layout overflow, image loading and interactive behaviour.

| Test | Expected behaviour |
| --- | --- |
| Responsive layout | Content fits the viewport without unwanted horizontal scrolling. |
| Image loading | Local product photographs and the logo load correctly. |
| Keyword search | Matching products appear and the result count updates. |
| Category filter | Only the chosen instrument category is displayed. |
| Sorting | Products follow the selected alphabetical or featured order. |
| No search results | An empty-state message and reset action are available. |
| Product details | The selected instrument's photograph and description appear. |
| Shortlist | Items can be added, removed and cleared; counts update. |
| Mobile menu | The menu opens and closes, including when a navigation link is selected. |
| Form validation | Blank or whitespace-only required fields are rejected. |
| Message generation | Enquiry links contain the appropriate encoded text. |

Before using the site commercially, verify the deployed URLs, external destinations and WhatsApp handoff on actual customer devices. Live message delivery and cross-browser accessibility testing are separate from local browser checks.

## Deployment on GitHub Pages

The project uses static files, making it suitable for GitHub Pages without a server or a build pipeline.

1. Sign in to [GitHub](https://github.com/) and create a public repository named `jamuna-musicals`.
2. Upload `index.html`, `styles.css`, `script.js`, `README.md` and the complete `assets/` directory to the root of the repository. Do not upload only the ZIP archive.
3. Commit the files to the `main` branch.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, select **Deploy from a branch**.
6. Choose `main` and `/ (root)`, then save.
7. Open the published URL displayed by GitHub Pages after deployment completes.
8. Check the homepage, photographs, navigation, product search and enquiry links on the published site.

The published website and repository URLs should be copied into the final project report once deployment is complete. GitHub generates the actual URL from the account and repository name.

Official instructions: [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Maintenance and future improvements

### Updating the website

- **Products:** Modify the `items` array in `script.js`. Give new products unique IDs and use an existing category or update the category controls to support a new one.
- **Photographs:** Place optimised files inside `assets/` and update the corresponding image paths and descriptions. Keep alternative text accurate.
- **Business details:** Update the contact information and links in `index.html`; update the WhatsApp number in `script.js` if it changes.
- **Design:** Adjust the CSS custom properties, component styles and responsive rules in `styles.css` to maintain a consistent appearance.
- **Publishing:** Commit updates to the configured GitHub Pages branch and verify the deployed site after each change.

### Current scope and possible extensions

The site is deliberately a lightweight product-discovery and enquiry experience. It does not provide real-time stock or prices, customer accounts, online payments, order management or a server-side content editor. The existing store remains available for broader product browsing.

Potential future improvements include complete SKU-specific photography, live inventory integration, a content management system and multilingual content. These can be considered according to the business's needs and maintenance capacity.

## Image credits and usage

The original Jamuna logo and instrument photographs come from the business's existing website and were provided for the project with the business owner's permission. Images were resized and converted to WebP where appropriate. No AI-generated instrument photographs are used.

| Local asset | Source filename |
| --- | --- |
| `jamuna-logo.png` | `logo-Jamuna-scaled-1.png` |
| `harmonium-hero.webp` | `landing-page-copy.png` |
| `tabla-lifestyle.webp` | `2-1 (1).png` |
| `blue-harmonium.webp` | `1-8-2.png` |
| `portable-harmonium.webp` | `8-1-2.png` |
| `tabla-set.webp` | `4-5-2.png` |
| `bayan.webp` | `1-5-2.png` |
| `dhol.webp` | `4-1-4.png` |
| `traditional-drum.webp` | `1-1-6.png` |
| `yamaha-f310.webp` | `Yamaha-F310-TBS-Tobacco-Brown-Sunburst-Acoustic-Guitar-2.png` |
| `yamaha-fs400.webp` | `Yamaha-FS400-SMOKY-BLACK-Acoustic-Guitar-1.png` |
| `yamaha-fs80c.webp` | `Yamaha-FS80C-Natural-Acoustic-Guitar-1.png` |
| `yamaha-psr-e483.webp` | `Yamaha-PSR‑E483-Portable-Keyboard-2-1.png` |
| `yamaha-psr-i510.webp` | `Yamaha-PSR-I510-Portable-Keyboard.png` |

Business branding, photographs and third-party product marks remain subject to their respective owners' rights. Publication of the repository does not grant unrestricted permission to reuse those materials independently.

AI-assisted development was used to support implementation, design refinement, documentation and testing. The website's branding and photographs are based on the business's existing materials.

## Contact and references

**Jamuna Musicals**  
SCO 2, Block C, Sector 27  
Chandigarh, India — 160019

- Website: <https://jamunamusic.com/>
- WhatsApp catalogue: <https://wa.me/c/918268888802>
- Telephone: +91 82688 88802
- Email: <jamunamusicindia@gmail.com>
- YouTube: <https://www.youtube.com/channel/UCdTaxK7s4iVsFgodw-yn85Q>

Development references:

- [MDN Web Docs — HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [MDN Web Docs — CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [MDN Web Docs — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [GitHub Pages documentation](https://docs.github.com/en/pages)

---

Developed as a web development final project for IIM Bangalore's BBA in Digital Business and Entrepreneurship programme.


## Expanded catalogue

The catalogue contains **44 entries**. The original product IDs are retained so existing saved items and shared links continue to work. Cards now explain the instrument, its intended use and key features, with longer descriptions and available specifications in the product detail dialog. The catalogue initially displays 18 entries, with a Show more button; search, brand filters and category filters always operate on the entire dataset.

Named additions are based on Jamuna’s published [traditional instruments](https://jamunamusic.com/indian-traditional-instruments/), [guitars](https://jamunamusic.com/guitars/), [tabla](https://jamunamusic.com/tabla/), [dholak](https://jamunamusic.com/dholak/) and [home catalogue](https://jamunamusic.com/) listings. Descriptions are written in original language using the published features. All prices and availability are confirmed through the shop, not stored as live inventory. Exact model photos are used where identifiable; other images are genuine catalogue photos from the supplied image archive clearly labelled as representative, and customers can view the official range for model-specific photography.

### Additional local photo assets

| Asset | Original file in supplied archive |
|---|---|
| `assets/harmonium-dark.webp` | `8-1-2.png` |
| `assets/harmonium-standing.webp` | `5-5-1.png` |
| `assets/harmonium-black.webp` | `4-7-2.png` |
| `assets/harmonium-blue-angle.webp` | `1-8-2.png` |
| `assets/tabla-pair.webp` | `4-5-2.png` |
| `assets/brass-bayan.webp` | `1-5-2.png` |
| `assets/dhol-decorated.webp` | `1-1-6.png` |
| `assets/guitar-black.webp` | `1-5.png` |
| `assets/guitar-sunburst-electric.webp` | `7-12.png` |
| `assets/guitar-silver-electric.webp` | `2-18.png` |
| `assets/guitar-brown-cutaway.webp` | `2-7.png` |
| `assets/guitar-brown.webp` | `3-1.png` |
| `assets/keyboard-mini-white.webp` | `2-5.png` |
| `assets/keyboard-mini-green.webp` | `1-2.png` |
| `assets/keyboard-slim.webp` | `2-9.png` |
| `assets/keyboard-arranger.webp` | `2-19.png` |
| `assets/keyboard-standard.webp` | `2-16.png` |
| `assets/keyboard-black.webp` | `2-17.png` |

