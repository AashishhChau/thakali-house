# Thakali House

Thakali House is a responsive frontend-only restaurant website for a fictional Nepali restaurant in Kathmandu. It lets visitors explore Nepali dishes, view dish details, add items to a cart, simulate an online order, request a table reservation, read reviews, and find restaurant contact and location information.

The application is a portfolio project. It uses local static data through a mock API and does not connect to a production backend or process real orders or payments.

## Features

- Responsive restaurant homepage with featured dishes, restaurant highlights, reviews, opening hours, location, and WhatsApp call to action
- Menu browsing by category: momos, chowmein, Thakali/Nepali meals, snacks, and drinks
- Individual food detail pages with ratings, descriptions, availability, quantity selection, and add-to-cart actions
- Cart drawer and full cart page with quantity controls, item removal, cart clearing, subtotal, NPR 100 delivery fee, and total calculation
- Frontend order form with name, phone, address, notes, and payment-method selection
- Simulated order submission with a generated order reference; eSewa and Khalti are displayed as UI-only options
- Reservation form with frontend validation for contact details, date, time, guest count, and special requests
- Simulated reservation submission with a generated confirmation reference
- Customer reviews page with calculated average rating
- WhatsApp floating button and contextual WhatsApp CTAs
- Google Maps embed and directions link
- Live Open Now / Closed Now indicator based on the configured weekly schedule
- Route-aware SEO title, description, Open Graph metadata, and canonical URL updates
- Loading, error, retry, and empty states for mock API-driven menu and review content
- Responsive navigation with desktop and mobile layouts, cart access, and active page highlighting

## Tech Stack

- React
- React DOM
- React Router DOM
- Vite
- Tailwind CSS
- Lucide React for interface icons
- ESLint via the project lint script
- Google Fonts: Fraunces and Work Sans for the application UI

## Project Structure

```text
thakali-house/
├── public/
│   ├── favicon.svg       # Browser favicon
│   ├── robots.txt        # Crawler rules and sitemap reference
│   └── sitemap.xml       # Public route sitemap
├── src/
│   ├── api/
│   │   └── mockApi.js    # Delayed mock data reads and simulated submissions
│   ├── components/
│   │   ├── CartDrawer.jsx       # Slide-in cart drawer
│   │   ├── CategoryFilter.jsx   # Menu category tabs
│   │   ├── Footer.jsx           # Site footer and restaurant details
│   │   ├── Icons.jsx            # Reusable icon components
│   │   ├── Location.jsx         # Google Maps embed and directions
│   │   ├── MenuCard.jsx         # Menu item card and add-to-cart action
│   │   ├── Navbar.jsx           # Responsive navigation and cart trigger
│   │   ├── OpeningHours.jsx     # Hours and live open-state indicator
│   │   ├── ReviewCard.jsx        # Review presentation
│   │   ├── Seo.jsx              # Page metadata and canonical URL updates
│   │   ├── StateViews.jsx       # Loading, error, and empty states
│   │   └── WhatsAppButton.jsx   # Floating button and WhatsApp CTAs
│   ├── context/
│   │   └── CartContext.jsx       # Cart reducer, totals, and drawer state
│   ├── data/
│   │   ├── menuData.js           # Menu categories and dish data
│   │   ├── restaurantInfo.js     # Contact, hours, location, and social data
│   │   └── reviewsData.js        # Local review data
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Cart.jsx
│   │   ├── Contact.jsx
│   │   ├── FoodDetails.jsx
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   ├── NotFound.jsx
│   │   ├── Reservation.jsx
│   │   └── Reviews.jsx
│   ├── screenshot/
│   │   ├── Cart.png       # Cart drawer screenshot
│   │   ├── contact.png    # Contact page screenshot
│   │   └── menu.png       # Menu page screenshot
│   ├── utils/
│   │   └── format.js             # NPR, dates, ratings, open-state, and WhatsApp helpers
│   ├── App.jsx                    # Shared shell and route definitions
│   ├── index.css                  # Tailwind layers and shared component styles
│   └── main.jsx                   # React entry point and providers
├── index.html                     # HTML shell, fonts, and base SEO metadata
├── package.json                   # Scripts and dependencies
├── postcss.config.js              # PostCSS and Tailwind configuration
├── tailwind.config.js             # Theme colors, fonts, shadows, and animations
└── vite.config.js                 # Vite React plugin configuration
```

# Thakali House

🌐 **Live Demo:** [Authentic Nepali Restaurant in Kathmandu | Thakali House](https://thakali-house.netlify.app/)

Thakali House is a responsive, frontend-only restaurant website built for a fictional Nepali restaurant in Kathmandu. Users can explore Nepali dishes, view detailed food information, add items to a cart, simulate an online order, request a table reservation, read customer reviews, and access restaurant contact and location details.

**Note:** This is a portfolio project. It uses local static data through a mock API and does not connect to a production backend or process real orders or payments.

## Installation & Setup

### 1. Clone the repository

Replace `<repository-url>` with the repository's Git URL:

```bash
git clone <repository-url>
cd thakali-house
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

No environment variables are required by the current codebase. There is no `.env` file or runtime environment-variable reference to configure.

### 4. Run the development server

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Build and preview production output

```bash
npm run build
npm run preview
```

### Run linting

```bash
npm run lint
```

## Environment Variables

The project currently uses no environment variables, so no `.env.example` file is needed. Restaurant contact details, menu data, reviews, schedule, map URLs, and social links are currently stored in `src/data/restaurantInfo.js`, `src/data/menuData.js`, and `src/data/reviewsData.js`.

## Usage

1. Start on the home page to view featured dishes, restaurant information, hours, location, and reviews.
2. Open the menu and filter dishes by category.
3. Select a dish to view its details, choose a quantity, and add it to the cart.
4. Open the cart drawer or `/cart` to adjust items and review totals.
5. Submit the order form to see the simulated order confirmation. No real order, payment, or delivery request is sent.
6. Use `/reservation` to submit a simulated table request.
7. Use the WhatsApp buttons, phone/email links, or Google Maps directions link to access the configured contact channels.

## Pages / Routes

| Route              | Page         | Purpose                                                                |
| ------------------ | ------------ | ---------------------------------------------------------------------- |
| `/`                | Home         | Featured dishes, highlights, reviews, hours, location, and contact CTA |
| `/menu`            | Menu         | Full menu with category filtering                                      |
| `/food/:id`        | Food Details | Details and cart action for one menu item                              |
| `/cart`            | Cart         | Cart review, order form, and simulated confirmation                    |
| `/reservation`     | Reservation  | Table reservation form and simulated confirmation                      |
| `/about`           | About        | Thakali House story and restaurant highlights                          |
| `/reviews`         | Reviews      | All reviews and average rating                                         |
| `/contact`         | Contact      | Contact details, hours, address, map, and directions                   |
| Any unmatched path | Not Found    | 404 page with a link back home                                         |

The navigation item labelled **Thakali Set** currently links to `/menu`; there is no separate Thakali Set route.

## Components

Shared layout components include `Navbar`, `Footer`, `CartDrawer`, and `WhatsAppFloatingButton`. Content components include `MenuCard`, `CategoryFilter`, `ReviewCard`, `OpeningHours`, and `Location`. `Seo` manages route-specific document metadata, while `StateViews` provides consistent loading, error, retry, and empty feedback. `CartContext` exposes cart operations and calculated totals to the application.

## API / Data

The project has no real HTTP backend. `src/api/mockApi.js` acts as a mock API layer over local data from `src/data/`.

| Mock function                           | Responsibility                                                        |
| --------------------------------------- | --------------------------------------------------------------------- |
| `fetchCategories()`                     | Returns menu categories after a simulated delay                       |
| `fetchMenuItems({ category })`          | Returns all or filtered menu items                                    |
| `fetchMenuItemById(id)`                 | Returns one menu item or an item-not-found error                      |
| `fetchFeaturedItems()`                  | Returns featured menu items                                           |
| `fetchReviews()`                        | Returns local review data                                             |
| `submitOrder(orderPayload)`             | Simulates order submission and returns an order reference             |
| `submitReservation(reservationPayload)` | Simulates reservation submission and returns a confirmation reference |

Reads use a 500 ms artificial delay. `SIMULATED_FAILURE_RATE` is set to `0` by default, but can be changed in `mockApi.js` during development to exercise error states. Order and reservation submissions are simulated frontend operations.

## Responsive Design

Tailwind responsive utilities provide layouts for mobile, tablet, and desktop screens. The navbar switches to a mobile menu below the `md` breakpoint, while menu, review, information, and form layouts expand from single-column mobile views to multi-column tablet and desktop layouts. Images, buttons, cards, forms, and the cart drawer adapt to available screen width.

## Screenshots

### Menu

![Thakali House menu page](src/screenshot/menu.png)

### Contact

![Thakali House contact page](src/screenshot/contact.png)

### Cart Drawer

![Thakali House cart drawer](src/screenshot/Cart.png)

## Future Improvements

- Replace the mock API with a secure production backend and persistent menu, review, order, and reservation storage.
- Connect eSewa and Khalti through their official payment integrations instead of UI-only options.
- Replace placeholder restaurant contact details, map data, canonical domain, social links, and food imagery with production values.
- Add server-side or service-backed order and reservation notifications.
- Add automated unit, integration, and end-to-end tests for routing, cart calculations, and form validation.
- Add a real restaurant administration workflow for managing dishes, availability, hours, and reviews.

## Learning / Purpose

This project demonstrates React component composition, client-side routing, reducer and context state management, responsive Tailwind CSS design, form validation, asynchronous UI states, mock API design, SEO metadata handling, and third-party link/embed integration in a frontend application.

## Author

- **Name:** Aashish Chaudhary
- **GitHub:** [AashishhChau](https://github.com/AashishhChau)
- **LinkedIn:** [Aashish Chaudhary](https://www.linkedin.com/in/chaudharyaashish/)

## License

This project currently has no project-level license specified.
