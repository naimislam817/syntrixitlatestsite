// ── HOW TO ADD SCREENSHOTS ────────────────────────────────────────────────────
// 1. Place your .png image inside the `public/` folder (e.g. public/sukhtara.png).
// 2. Replace `screenshot: null` below with `screenshot: "/sukhtara.png"`.
//    (Files in `public/` are served directly from `/` by Vite.)
// ─────────────────────────────────────────────────────────────────────────────

export const projects = [
  {
    id: "hotel-sukhtara",
    num: "01",
    tag: "Hospitality · Hotel Booking & CMS",
    category: "Hospitality",
    title: "Hotel Sukhtara",
    client: "Hotel Sukhtara",
    url: "https://www.sukhtarahotel.com",
    domain: "sukhtarahotel.com",
    status: "Live",
    delivery: "2 weeks",
    color: "#00ffff",
    industry: "Hospitality / Hotel",
    screenshot: null, // Add public/sukhtara.png, then change null -> "/sukhtara.png"
    imgAlt: "Hotel Sukhtara booking platform and admin CMS",
    highlights: ["Direct Reservation Flow", "Real-Time Supabase CMS", "Role-Protected Admin", "PHPMailer SMTP Alerts"],
    summary:
      "Full-stack hotel management and direct-booking platform featuring a guest storefront with interactive room galleries, dining and banquet PDF showcases, Schema.org SEO, and a seamless direct reservation workflow.",
    challenge:
      "Hotel Sukhtara needed a unified digital platform where guests can browse rooms, inspect dining/banquet menus, and reserve directly — while giving staff complete control over rooms, media, and bookings without touching code.",
    solution:
      "Engineered a custom guest storefront backed by a real-time Supabase CMS and a role-protected admin dashboard with drag-and-drop room ordering, media and PDF uploads, booking status management, and hardened PHPMailer SMTP reservation notifications.",
    what: [
      "Guest storefront with interactive room galleries & direct reservation workflow",
      "Dining & banquet PDF showcases for events and hospitality packages",
      "Real-time Supabase CMS with role-protected admin dashboard",
      "Drag-and-drop room ordering, media/PDF uploads & booking status management",
      "Hardened PHPMailer SMTP automated reservation notifications",
      "Schema.org structured data & technical SEO implementation",
    ],
    tech: ["React", "Supabase", "PostgreSQL", "PHPMailer SMTP", "Schema.org SEO"],
    facebook: false,
    result:
      "Delivered in 2 weeks — a live hospitality platform uniting guest direct bookings with a real-time staff management dashboard and automated email confirmations.",
  },
  {
    id: "link-my-ride",
    num: "02",
    tag: "E-Commerce · Motorcycle Gear",
    category: "E-Commerce",
    title: "Link My Ride",
    client: "Link My Ride",
    url: "https://link-my-ride-izsh.vercel.app/",
    domain: "link-my-ride-izsh.vercel.app",
    status: "Live",
    delivery: "2 weeks",
    color: "#f5e642",
    industry: "Motorcycle Gear / E-Commerce",
    screenshot: "/linkmyride.png",
    gallery: [
      { src: "/linkmyride.png", label: "Storefront Overview" },
      { src: "/linkmyride-admin-overview.png", label: "Admin Sales Analytics" },
      { src: "/linkmyride-inventory.png", label: "Inventory & Drag-Drop Media" },
      { src: "/linkmyride-orders.png", label: "Orders & Printable Invoices" },
      { src: "/linkmyride-mobile.png", label: "Mobile 1-Click & WhatsApp Order" },
    ],
    imgAlt: "Link My Ride motorcycle gear e-commerce store",
    highlights: ["1-Click & WhatsApp Order", "Dhaka / Outside Fees", "Custom SVG Analytics", "Printable Invoices"],
    summary:
      "Motorcycle gear e-commerce store and admin command center built for Bangladesh. Combines full cart checkout with 1-click and WhatsApp ordering, automatic Dhaka vs. outside-Dhaka delivery fees, and a zero-code daily operations dashboard.",
    challenge:
      "Motorcycle gear shoppers in Bangladesh expect fast mobile buying — including instant WhatsApp or 1-click checkout with accurate regional delivery pricing — while the team needed full control over inventory, promos, reviews, and invoices.",
    solution:
      "Built on React, Vite, and Supabase (PostgreSQL, Auth, Storage, Realtime) with custom SVG sales analytics, drag-and-drop media uploads, photo-review moderation, printable invoices, a promo CMS for hero/gifts/offers, and Meta Pixel tracking.",
    what: [
      "Storefront with full cart checkout + 1-click & WhatsApp ordering",
      "Automated Dhaka vs. outside-Dhaka delivery fee calculation",
      "Admin command center with custom SVG sales analytics & order management",
      "Drag-and-drop media manager & customer photo-review moderation",
      "Printable customer invoices & promo CMS (hero banners, gifts, offers)",
      "Meta Pixel conversion tracking integrated across storefront flows",
    ],
    tech: ["React", "Vite", "Supabase", "PostgreSQL", "Meta Pixel", "WhatsApp Checkout"],
    facebook: true,
    result:
      "Delivered in 2 weeks — live storefront and admin command center where the team runs daily inventory, orders, promos, and invoicing with zero code changes.",
  },
  {
    id: "hamid-foods",
    num: "03",
    tag: "Food · Full-Stack E-Commerce",
    category: "E-Commerce",
    title: "Hamid Foods",
    client: "Hamid Foods",
    url: "https://www.hamidfoods.com",
    domain: "hamidfoods.com",
    status: "In Production",
    delivery: "In Production",
    color: "#ff6b6b",
    industry: "Food / E-Commerce",
    screenshot: null, // Add public/hamidfoods.png, then change null -> "/hamidfoods.png"
    imgAlt: "Hamid Foods online store and admin dashboard",
    highlights: ["Complete E-Commerce Cycle", "Admin Dashboard", "Cart & Checkout", "Order Tracking"],
    summary:
      "End-to-end food e-commerce platform covering the complete online shopping cycle — from product discovery and cart checkout to a dedicated admin dashboard with all core store operations.",
    challenge:
      "Hamid Foods needed a reliable, conversion-focused online store capable of handling the full customer buying journey while keeping product catalog and order operations simple for administrators.",
    solution:
      "Architecting and shipping a complete e-commerce cycle with streamlined browsing, cart and checkout experience, and an integrated admin dashboard equipped with all core store management features.",
    what: [
      "Complete customer e-commerce storefront & product catalog",
      "Cart, checkout, and streamlined order placement flow",
      "Integrated admin dashboard for products, orders, and store operations",
      "Core e-commerce feature set tailored for food retail",
    ],
    tech: ["Full-Stack E-Commerce", "Admin Dashboard", "Cart & Checkout", "Responsive UI"],
    facebook: false,
    result:
      "Currently in active production — rolling out the full e-commerce buying flow and admin operations suite.",
  },
  {
    id: "connecting-dots",
    num: "04",
    tag: "Digital Subscriptions · Marketplace",
    category: "Digital Products",
    title: "Connecting Dots",
    client: "Connecting Dots",
    url: "https://connectingdots.dev/",
    domain: "connectingdots.dev",
    status: "Live",
    delivery: "9–12 days",
    color: "#4ade80",
    industry: "Digital Subscriptions",
    screenshot: "/connectingdots.png",
    imgAlt: "Connecting Dots digital subscription marketplace",
    highlights: ["Fast Marketplace UX", "Admin Panel & Dashboard", "Smooth Customer Flow", "9–12 Days Delivery"],
    summary:
      "Clean, fast digital subscription marketplace paired with an intuitive admin panel and dashboard — engineered to feel effortless for both customers purchasing subscriptions and admins managing fulfillment.",
    challenge:
      "Selling digital subscriptions requires speed, clarity, and trust: customers want instant clarity on plans and friction-free ordering, while admins need a clean dashboard to manage listings and orders.",
    solution:
      "Built a snappy, clutter-free digital subscription marketplace with structured service tiers, fast navigation, and a dedicated admin panel designed for smooth day-to-day management.",
    what: [
      "Clean, high-speed digital subscription marketplace storefront",
      "Customer-friendly browsing and subscription selection flow",
      "Dedicated admin panel and management dashboard",
      "Rapid end-to-end build and launch within 9–12 days",
    ],
    tech: ["React", "Admin Dashboard", "Marketplace UI", "Fast Performance"],
    facebook: true,
    result:
      "Delivered in 9–12 days — live digital subscription marketplace delivering a smooth experience for both customers and admins.",
  },
  {
    id: "event-management-platform",
    num: "05",
    tag: "Events · Agency Platform",
    category: "Events",
    title: "Event Management Platform",
    client: "Event Agency Partner",
    url: "https://embtest01.netlify.app/",
    domain: "embtest01.netlify.app",
    status: "In Production",
    delivery: "In Production",
    color: "#a78bfa",
    industry: "Events / Agency",
    screenshot: null, // Add public/events.png, then change null -> "/events.png"
    imgAlt: "Event Management Platform built for an agency",
    highlights: ["Agency Event Showcase", "Booking & Inquiry UX", "Responsive Layout", "Modern Visual System"],
    summary:
      "Dedicated event management website built for an agency — designed to showcase event services, highlight past productions, and convert event inquiries smoothly across desktop and mobile.",
    challenge:
      "An event agency needs a visual, structured web presence that immediately communicates credibility and makes it simple for corporate and private clients to explore services and inquire.",
    solution:
      "Developing a responsive agency event platform focused on clear service presentation, strong visual hierarchy, and streamlined client inquiry pathways.",
    what: [
      "Custom event management website tailored for an agency",
      "Structured showcase of event services and capabilities",
      "Mobile-first responsive interface for prospective clients",
      "Direct inquiry and consultation pathways",
    ],
    tech: ["React", "Agency Web Platform", "Responsive Design", "Netlify"],
    facebook: false,
    result:
      "Currently in production — live staging preview deployed on Netlify while finalizing agency assets.",
  },
];
