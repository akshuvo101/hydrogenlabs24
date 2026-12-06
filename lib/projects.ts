import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "zoot-times",
    title: "Zoot Times",
    subtitle: "Premium E-commerce Experience",
    category: "E-commerce",
    status: "Completed",
    featured: true,
    description:
      "A premium e-commerce platform for watches, perfumes, and jewelry, designed to deliver an elegant shopping experience with secure checkout and streamlined store management.",
    overview:
      "Zoot Times is a modern online storefront that brings multiple premium product categories together in one cohesive shopping experience.",
    purpose:
      "Create a professional online shopping platform where customers can explore products and place orders while administrators manage the store efficiently.",
    audience:
      "Customers interested in watches, perfumes, and jewelry, along with store administrators.",
    challenge:
      "Build a cohesive shopping experience across multiple product categories while keeping product discovery, checkout, and store administration simple.",
    solution:
      "Developed a responsive storefront with organized product collections, streamlined shopping flows, secure checkout workflows, and an administrative dashboard.",
    features: [
      {
        title: "Premium Product Collections",
        description:
          "Organized product showcases for watches, perfumes, and jewelry.",
        icon: "shopping-bag",
      },
      {
        title: "Responsive Shopping Experience",
        description:
          "A consistent and accessible shopping interface across desktop, tablet, and mobile.",
        icon: "responsive",
      },
      {
        title: "Secure Checkout Workflow",
        description:
          "A structured checkout experience for customer orders.",
        icon: "checkout",
      },
      {
        title: "Admin Dashboard",
        description:
          "Store-management tools for handling products and customer orders.",
        icon: "dashboard",
      },
    ],
    image: "/zoot-times.png",
    imageAlt: "Zoot Times premium e-commerce storefront",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    outcome:
      "A complete e-commerce experience with product discovery, responsive shopping, checkout workflows, and centralized store management.",
    liveUrl: "https://zoot-times.vercel.app/",
    quoteServiceSlug: "e-commerce-websites",
  },

  {
    slug: "psychomentalhub",
    title: "PsychoMentalHub",
    subtitle: "AI-Assisted Student Wellness Platform",
    category: "AI & Web Application",
    status: "Completed",
    featured: true,
    description:
      "An AI-assisted student mental wellness platform designed to provide digital wellness resources, self-assessment experiences, and intelligent conversational support.",
    overview:
      "PsychoMentalHub is a student-focused platform combining digital wellness tools with AI-assisted features in one accessible environment.",
    purpose:
      "Make student wellness resources and self-reflection tools more accessible through a dedicated digital platform.",
    audience:
      "University students seeking accessible wellness resources and digital self-assessment tools.",
    challenge:
      "Bring wellness resources, assessments, and AI-assisted support together while maintaining a clear, approachable user experience.",
    solution:
      "Developed a role-based platform with student, counselor, and administrator experiences, wellness assessments, and a bilingual AI assistant.",
    features: [
      {
        title: "Wellness Assessments",
        description:
          "Digital self-assessment experiences covering areas such as mood, sleep, stress, and anxiety.",
        icon: "activity",
      },
      {
        title: "WellMind AI",
        description:
          "A Bangla and English AI-assisted conversational wellness experience.",
        icon: "brain",
      },
      {
        title: "Role-Based Dashboards",
        description:
          "Separate experiences for students, counselors, and administrators.",
        icon: "dashboard",
      },
      {
        title: "Wellness Insights",
        description:
          "Organized wellness information to support personal reflection.",
        icon: "chart",
      },
    ],
    image: "/PsychoMentalHub.png",
    imageAlt:
      "PsychoMentalHub AI-assisted student mental wellness platform interface",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Google Gemini",
    ],
    outcome:
      "A unified student wellness platform combining role-based access, digital assessments, and bilingual AI-assisted support. The AI assistant is not a diagnostic tool.",
    liveUrl: "https://psychomentalhub.vercel.app/",
    quoteServiceSlug: "custom-web-applications",
  },

  {
    slug: "limarts-craftilla",
    title: "LimArt's Craftilla",
    subtitle: "Handcrafted Products Marketplace",
    category: "E-commerce",
    status: "Completed",
    featured: true,
    description:
      "A modern marketplace for handcrafted products, combining elegant product presentations, intuitive navigation, and responsive shopping experiences.",
    overview:
      "LimArt's Craftilla provides an online space for discovering handcrafted products and artisan creations.",
    purpose:
      "Present handcrafted collections through an accessible and visually engaging online shopping experience.",
    audience:
      "Customers interested in handcrafted products, creative designs, and artisan collections.",
    challenge:
      "Make handcrafted products easy to discover while presenting different creations in a consistent and engaging way.",
    solution:
      "Created a responsive marketplace experience with organized product showcases and straightforward navigation.",
    features: [
      {
        title: "Handcrafted Collections",
        description:
          "Product showcases that highlight artisan creations.",
        icon: "handcrafted",
      },
      {
        title: "Intuitive Navigation",
        description:
          "Clear navigation for discovering products and collections.",
        icon: "navigation",
      },
      {
        title: "Responsive Interface",
        description:
          "A consistent browsing experience across different screen sizes.",
        icon: "responsive",
      },
      {
        title: "Shopping Experience",
        description:
          "An online marketplace experience for handcrafted products.",
        icon: "shopping-bag",
      },
    ],
    image: "/limarts-craftilla.png",
    imageAlt: "LimArt's Craftilla handcrafted products marketplace",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    outcome:
      "A responsive marketplace experience with organized product presentations and accessible navigation.",
    liveUrl: "https://limart-s-craftilla.vercel.app/",
    quoteServiceSlug: "e-commerce-websites",
  },

  {
    slug: "tisa-global",
    title: "TISA Global",
    subtitle: "International Travel Platform",
    category: "Travel & Web Application",
    status: "Completed",
    featured: true,
    description:
      "An international travel platform designed to bring travel planning, destination discovery, and travel-related services into one digital experience.",
    overview:
      "TISA Global is a travel-focused web application designed to organize travel information and planning experiences.",
    purpose:
      "Provide a centralized digital experience for users exploring international travel services.",
    audience:
      "Travelers looking for organized travel information and planning support.",
    challenge:
      "Bring different travel-related tools and information into a unified and easy-to-navigate platform.",
    solution:
      "Developed a travel platform concept with travel profiles, trip planning, event discovery, document checklists, and AI-assisted support.",
    features: [
      {
        title: "Travel Planning",
        description:
          "Tools for organizing travel plans and trip-related information.",
        icon: "map",
      },
      {
        title: "TISA AI Assistant",
        description:
          "AI-assisted support for travel-related questions and planning.",
        icon: "brain",
      },
      {
        title: "Travel Profiles",
        description:
          "A centralized space for organizing traveler information.",
        icon: "user",
      },
      {
        title: "Document Checklists",
        description:
          "Organized checklists for travel and visa-related documents.",
        icon: "clipboard-check",
      },
    ],
    image: "/tisa-global.png",
    imageAlt: "TISA Global international travel platform interface",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Google Gemini",
    ],
    outcome:
      "A unified travel platform experience combining planning tools, travel information, and AI-assisted features.",
    liveUrl: "https://tisa-global.vercel.app/",
    quoteServiceSlug: "custom-web-applications",
  },

  {
    slug: "ecommerce",
    title: "Modern E-Commerce Platform",
    subtitle: "Modern Online Shopping Experience",
    category: "E-commerce",
    status: "Completed",
    featured: false,
    description:
      "A modern e-commerce platform focused on product presentation and a straightforward online shopping experience.",
    overview:
      "A web-based storefront built to demonstrate a modern e-commerce experience.",
    purpose:
      "Provide a clean online shopping interface with a contemporary frontend experience.",
    audience:
      "Online shoppers looking for a straightforward product browsing experience.",
    challenge:
      "Create a clean and accessible shopping interface that makes product discovery straightforward.",
    solution:
      "Built a modern storefront experience with product presentation and a responsive frontend.",
    image: "/e-commerce1.png",
    imageAlt: "Modern e-commerce platform storefront screenshot",
    tech: ["Next.js", "Stripe", "Tailwind CSS"],
    outcome:
      "A modern storefront demonstrating an e-commerce-focused web application.",
    liveUrl: "https://e-commerce-site-khaki-two.vercel.app/",
    quoteServiceSlug: "e-commerce-websites",
  },

  {
    slug: "3d-solar-system-simulation",
    title: "3D Solar System Simulation",
    subtitle: "Interactive 3D Learning Experience",
    category: "Interactive Experience",
    status: "Completed",
    featured: true,
    description:
      "An interactive 3D educational experience that allows users to explore a visual representation of the solar system through planetary controls.",
    overview:
      "A browser-based 3D simulation designed to make solar system exploration more visual and interactive.",
    purpose:
      "Create an engaging educational experience for exploring planets and their positions in a three-dimensional environment.",
    audience:
      "Students, educators, and users interested in astronomy and interactive learning.",
    challenge:
      "Make solar system exploration more engaging than a static educational illustration.",
    solution:
      "Built an interactive 3D environment with real-time visualization and planetary controls.",
    features: [
      {
        title: "3D Solar System",
        description:
          "A three-dimensional visualization of the solar system.",
        icon: "orbit",
      },
      {
        title: "Interactive Planet Controls",
        description:
          "Controls for exploring planetary objects in the simulation.",
        icon: "controls",
      },
    ],
    image: "/solar-system.webp",
    imageAlt: "Interactive 3D solar system simulation",
    tech: ["Next.js", "Three.js", "TypeScript"],
    outcome:
      "An interactive educational experience combining real-time 3D visualization and planetary exploration.",
    liveUrl: "https://3d-solar-system-visualizer.vercel.app/",
  },
  {
    slug: "restaurant-website",
    title: "Restaurant Website",
    subtitle: "Restaurant & Food Business Solution",
    category: "Restaurant & Hospitality",
    status: "Completed",
    featured: true,
    description:
      "A modern restaurant website designed to showcase food menus, highlight signature dishes, and help customers discover restaurant services through an engaging digital experience.",
    overview:
      "A professional restaurant website concept that brings menu presentation, restaurant information, and customer inquiries together in one responsive platform.",
    purpose:
      "Help restaurants establish a professional online presence, present their menus, and make it easier for customers to explore their offerings.",
    audience:
      "Restaurants, cafés, food businesses, and hospitality brands looking to improve their digital presence.",
    challenge:
      "Present food items, restaurant information, and customer-facing features in an attractive and easy-to-navigate experience.",
    solution:
      "Created a responsive restaurant website experience with structured menu sections, appealing food presentations, restaurant information, and clear customer call-to-action areas.",
    features: [
      {
        title: "Digital Food Menu",
        description:
          "Organized food categories and menu presentations that help customers explore available dishes.",
        icon: "shopping-bag",
      },
      {
        title: "Food & Dish Showcase",
        description:
          "Visually engaging sections to highlight signature dishes and popular menu items.",
        icon: "responsive",
      },
      {
        title: "Restaurant Information",
        description:
          "Dedicated sections for restaurant details, opening hours, location, and contact information.",
        icon: "navigation",
      },
      {
        title: "Customer Inquiries",
        description:
          "Clear contact and inquiry options that help customers connect with the restaurant.",
        icon: "dashboard",
      },
    ],
    image: "/cover-img.png",
    imageAlt:
      "Modern restaurant website featuring food menus and restaurant information",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    outcome:
      "A responsive restaurant website concept demonstrating how food businesses can present their menus, showcase dishes, and build a stronger online presence.",
    liveUrl: "https://dineo-nextjs-template.vercel.app",
    quoteServiceSlug: "business-corporate-websites",
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured,
);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}