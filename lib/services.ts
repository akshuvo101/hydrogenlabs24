import type { Service } from "@/types/service";

export const services: Service[] = [
  {
    id: "portfolio-website",
    slug: "portfolio-websites",
    title: "Portfolio & Personal Websites",
    shortDescription:
      "A distinctive online portfolio that presents your work and expertise clearly.",
    image: "/services/portfolio-websites.svg",
    description:
      "Showcase your work with a tailored portfolio website that reflects your professional identity. We organize projects, services, and contact paths into a polished experience that is easy to explore on any screen.",
    features: [
      "Custom visual direction and responsive layouts",
      "Project, case study, and service presentation",
      "Accessible contact and inquiry paths",
      "Search-friendly structure and performance tuning",
    ],
    idealCustomers: [
      "Independent professionals and creators",
      "Consultants and founders",
      "Creative and professional studios",
    ],
  },
  {
    id: "ecommerce-website",
    slug: "e-commerce-websites",
    title: "E-commerce Websites",
    shortDescription:
      "A considered storefront built around your products and customer journey.",
    image: "/services/e-commerce-websites.svg",
    description:
      "Create a clear, responsive shopping experience tailored to your catalog and operations. We can shape the storefront, product discovery, and checkout journey around your business requirements and selected platform.",
    features: [
      "Product catalog and category experiences",
      "Responsive product detail and cart interfaces",
      "Checkout and platform integrations scoped to your needs",
      "Store management workflows and accessible UI",
    ],
    idealCustomers: [
      "Retail and direct-to-consumer businesses",
      "Makers and product brands",
      "Businesses modernizing an existing store",
    ],
  },
  {
    id: "ai-chatbot",
    slug: "ai-chatbots-assistants",
    title: "AI Chatbots & Intelligent Assistants",
    shortDescription:
      "Helpful conversational experiences connected to your business workflows.",
    image: "/services/ai-chatbots-assistants.svg",
    description:
      "Plan and build AI-powered assistants that make information easier to find and routine interactions easier to handle. Each solution is scoped around your content, user needs, and the integrations appropriate for your workflow.",
    features: [
      "Conversational interface and guided user flows",
      "Knowledge and content source integration",
      "Escalation paths for human support",
      "Responsible scope, testing, and iteration",
    ],
    idealCustomers: [
      "Customer support teams",
      "Service businesses with recurring inquiries",
      "Organizations exploring AI-assisted workflows",
    ],
  },
  {
    id: "custom-web-application",
    slug: "custom-web-applications",
    title: "Custom Web Applications",
    shortDescription:
      "Purpose-built web software for the way your team actually works.",
    image: "/services/custom-web-applications.svg",
    description:
      "Turn a business process or product idea into a practical web application. We work with you to define the right experience, build the required interfaces and integrations, and create a foundation that can evolve with your needs.",
    features: [
      "Workflow discovery and interface planning",
      "Custom dashboards, forms, and user experiences",
      "API and third-party service integrations",
      "Responsive implementation and quality checks",
    ],
    idealCustomers: [
      "Teams replacing manual processes",
      "Businesses with specialized internal workflows",
      "Founders validating a software product idea",
    ],
  },
  {
    id: "business-corporate-website",
    slug: "business-corporate-websites",
    title: "Business & Corporate Websites",
    shortDescription:
      "A professional company website that makes your offer easy to understand.",
    image: "/services/business-corporate-websites.svg",
    description:
      "Present your organization with a clear, trustworthy website built around your services, audiences, and goals. We bring the important information together in a cohesive experience that supports enquiries and future growth.",
    features: [
      "Brand-aligned page structure and visual design",
      "Service, team, and company information layouts",
      "Contact forms and clear calls to action",
      "Responsive, accessible, search-ready foundations",
    ],
    idealCustomers: [
      "Small and growing businesses",
      "Professional service firms",
      "Organizations refreshing an existing website",
    ],
  },
  {
    id: "booking-management-system",
    slug: "booking-management-systems",
    title: "Booking & Management Systems",
    shortDescription:
      "Streamline appointments, schedules, and day-to-day service operations.",
    image: "/services/booking-management-systems.svg",
    description:
      "Bring booking and operational tools into a more useful digital workflow. Depending on your requirements, a system can connect customer scheduling with staff availability, service details, and administrative tasks.",
    features: [
      "Booking and availability interfaces",
      "Service, staff, and schedule management views",
      "Customer and staff workflow planning",
      "Notifications and external integrations scoped to the project",
    ],
    idealCustomers: [
      "Appointment-based service providers",
      "Studios and consultancies",
      "Teams coordinating schedules or resources",
    ],
  },
  {
    id: "landing-marketing-website",
    slug: "landing-pages-marketing-websites",
    title: "Landing Pages & Marketing Websites",
    shortDescription:
      "Focused campaign pages that explain your offer and guide the next step.",
    image: "/services/landing-pages-marketing-websites.svg",
    description:
      "Give a campaign, product, or service a focused online destination. We shape the message, page structure, and calls to action around your audience so visitors can understand the value and take a clear next step.",
    features: [
      "Campaign-focused page structure",
      "Responsive layouts and clear calls to action",
      "Lead capture and analytics integrations as scoped",
      "Performance and accessibility review",
    ],
    idealCustomers: [
      "Businesses launching a new offer",
      "Marketing teams running campaigns",
      "Startups explaining an early-stage product",
    ],
  },
  {
    id: "saas-web-platform",
    slug: "saas-web-platforms",
    title: "SaaS Platforms & AI-Powered Products",
    shortDescription:
      "Flexible platform experiences for products, members, and teams.",
    image: "/services/saas-web-platforms.svg",
    description:
      "Build a web platform around the people who use and manage your product. We can help plan and implement core product experiences, account areas, administration tools, and integrations that fit the platform's intended scope.",
    features: [
      "Product and account experience planning",
      "Role-aware dashboards and administration interfaces",
      "Integration-ready architecture and UI",
      "Responsive foundations designed to evolve",
    ],
    idealCustomers: [
      "Founders developing a SaaS product",
      "Businesses creating member or partner portals",
      "Teams extending an existing web platform",
    ],
  },
];

export const developmentProcess = [
  {
    title: "Discover",
    description:
      "Clarify your goals, audience, requirements, and constraints together.",
  },
  {
    title: "Plan",
    description:
      "Agree on scope, structure, priorities, and a practical delivery plan.",
  },
  {
    title: "Build",
    description:
      "Design and develop the solution with regular reviews and feedback.",
  },
  {
    title: "Launch",
    description:
      "Test the experience, prepare the handoff, and support the agreed launch.",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
