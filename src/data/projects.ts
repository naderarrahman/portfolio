export interface Project {
  slug: string
  title: string
  category: "Full Stack" | "React" | "Next.js"
  description: string
  image: string
  techStack: string[]
  liveLink: string
  serverGithubLink?: string
  githubLink: string
  challenges: string
  improvements: string
  features: string[]
}

export const projects: Project[] = [
    {
    slug: "lifelink",
    title: "LifeLink",
    category: "Full Stack",
    description: "A full-stack blood donation and community support platform designed to connect blood donors with recipients efficiently, featuring donor search, donation request management, Stripe funding, and an AI assistant.",
    image: "/projects/LifeLink.png",
    techStack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Better Auth", "JWT", "Stripe"],
    liveLink: "https://lifelink-blood-donation-23r8.vercel.app",
    githubLink: "https://github.com/naderarrahman/lifelink-blood-donation/tree/main/client",
    serverGithubLink: "https://github.com/naderarrahman/lifelink-blood-donation/tree/main/server",
    challenges: "Integrating multiple core workflows—role-based dashboards, blood-group filtered donor search, Stripe funding, and an AI-powered chatbot—into a single maintainable full-stack architecture while ensuring secure route protection with Better Auth and JWT verification.",
    improvements: "Adding real-time donor availability notifications via email or SMS, integrating an interactive map for locating nearby blood banks and donors, and expanding the AI chatbot with location-aware emergency guidance.",
    features: [
      "Donor search with blood group filtering",
      "Create and manage blood donation requests",
      "Role-based dashboards with protected routes",
      "Stripe-powered funding system integration",
      "AI-powered chatbot for real-time user assistance",
      "Secure Better Auth & JWT authentication with Dark/Light mode"
    ]
  },
  {
    slug: "equip-vault",
    title: "EquipVault",
    category: "Full Stack",
    description: "A modern, full-stack equipment rental marketplace where individuals and businesses can list, discover, book, and pay for professional tools, cameras, and machinery with end-to-end role-based workflow management.",
    image: "/projects/EquipVault.jpg", 
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Express.js", "MongoDB Atlas", "Better Auth", "Stripe", "Framer Motion"],
    liveLink: "https://equip-vault.vercel.app",
    githubLink: "https://github.com/naderarrahman/EquipVault", 
    serverGithubLink: "https://github.com/naderarrahman/EquipVault-server",
    challenges: "Implementing a highly secure Role-Based Access Control (RBAC) system across three distinct user roles (Customer, Owner, Admin) while preventing MongoDB connection timeouts (Topology Closed) in a serverless Vercel environment. Integrating Stripe Checkout for secure payments and ImgBB for seamless client-side image uploads added significant architectural complexity.",
    improvements: "Implementing automated email notifications for booking confirmations and status changes, and adding a cron job to automatically update booking statuses when rental end dates pass. Introducing interactive data visualization charts with Recharts for deeper analytics in the Admin and Owner dashboards.",
    features: [
      "Multi-role Authentication & RBAC (Customer, Owner, Admin)",
      "Advanced server-side filtering, searching & sorting",
      "Secure Stripe payment gateway integration",
      "Equipment listing with ImgBB cloud image uploads",
      "Dynamic dashboards with role-specific analytics",
      "Dark/Light mode with smooth Framer Motion animations"
    ]
  },
   {
    slug: "join-us",
    title: "JoinUs",
    category: "Full Stack",
    description: "A community-driven event management platform where users can create, join, and track social service events in their local area. Built to connect passionate individuals with local community service opportunities.",
    image: "/projects/JoinUp.jpg", 
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI", "Express.js", "MongoDB Atlas", "BetterAuth", "JWT"],
    liveLink: "https://join-up-sigma.vercel.app",
    githubLink: "https://github.com/naderarrahman/JoinUp", 
    serverGithubLink: "https://github.com/naderarrahman/JoinUp-Server",
    challenges: "Implementing a robust JWT and JWKS verification system on the Express backend to protect private API routes. Additionally, creating a dynamic UI logic where events automatically transition from 'Upcoming' to 'Past/Ended' based on the current date required careful state management across both client and server.",
    improvements: "Adding real-time chat functionality for event organizers and participants, integrating a notification system for upcoming events, and building an interactive map view to show event locations in the user's vicinity.",
    features: [
      "Secure Email/Password & Google OAuth via BetterAuth",
      "Complete Event CRUD (Create, Update, Delete) capabilities",
      "Dynamic Bento-grid gallery with glassmorphism UI",
      "Automated event status transition (Upcoming to Past)",
      "Protected routes using Next.js Middleware & JWT",
      "Fully responsive design with Dark/Light mode support"
    ]
  },
  {
    slug: "bangla-news-24",
    title: "Bangla News 24",
    category: "Next.js",
    description: "A modern Bengali news portal featuring category-based browsing, social authentication, and protected content using Better Auth and MongoDB.",
    image: "/projects/bangla-news-24.jpg", 
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "DaisyUI", "Better Auth", "MongoDB Atlas"],
    liveLink: "https://bangla-news-24-navy.vercel.app/",
    githubLink: "https://github.com/naderarrahman/bangla-news-24", 
    challenges: "Implementing secure server-side route protection and seamlessly integrating Google and GitHub OAuth providers. Managing complex session states and ensuring secure access to protected news content was a significant learning curve.",
    improvements: "Adding a comprehensive search feature with keyword filtering, user bookmarks for saving articles, and an editorial dashboard for news management. Implementing pagination and personalized news recommendations.",
    features: [
      "Email & Social Authentication (Google, GitHub OAuth)",
      "Category-based news browsing with dynamic routes",
      "Protected article content with guest previews",
      "Scrolling headline marquee and responsive news grids",
      "User profile management with inline updates",
      "Custom 404 pages and loading states for better UX"
    ]
  },
  {
    slug: "bazardor",
    title: "BazarDor",
    category: "Next.js",
    description: "A responsive Bengali market price tracker to view daily commodity prices, compare across markets, and identify price fluctuations.",
    image: "/projects/bazar-dar.jpg",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Better Auth", "MongoDB Atlas"],
    liveLink: "https://bazar-dor-liard.vercel.app",
    githubLink: "https://github.com/naderarrahman/bazar-dor",
    challenges: "Handling numeric sorting using Bengali numerals required custom logic. Additionally, configuring complex API caching with revalidation for real-time price updates across multiple market categories was challenging.",
    improvements: "Adding historical price charts to visualize trends over time, setting up price drop alerts for users, and introducing advanced filtering by specific markets. Expanding market coverage.",
    features: [
      "Daily market price tracking for essential commodities",
      "Top price increases and decreases at a glance",
      "Compare prices across 12+ different markets",
      "Sort products by price using Bengali numerals",
      "Infinite scrolling price ticker",
      "Dynamic Bengali date formatting and typography"
    ]
  },
  {
    slug: "fitlog",
    title: "FITLOG",
    category: "Next.js",
    description: "A modern fitness tracking application to browse workouts, manage daily training plans, and track calories and duration.",
    image: "/projects/fit-log.jpg",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Context API", "Lucide React"],
    liveLink: "https://fit-log-gamma-jet.vercel.app/",
    githubLink: "https://github.com/naderarrahman/fit-log",
    challenges: "Syncing saved exercises seamlessly with the daily workout plans using React Context API and handling dynamic route navigation without losing state. Ensuring build-safe routing with client-side suspense boundaries.",
    improvements: "Introducing user authentication to save data permanently across devices, generating workout history charts, and adding a social sharing feature to share workout plans with friends.",
    features: [
      "Dynamic daily workout planning with real-time tracking",
      "Saved exercises sync with header navigation badges",
      "Smart sorting by duration, calories, and user ratings",
      "Interactive workout details page with save/plan toggles",
      "Optimized UX with loading states and custom 404 pages",
      "Responsive layouts for mobile and desktop"
    ]
  },
  {
    slug: "devstack",
    title: "DevStack",
    category: "React",
    description: "An interactive technology stack builder allowing developers to discover, organize, and manage their favorite tech stack.",
    image: "/projects/dev-stack.jpg",
    techStack: ["React.js", "Vite", "TypeScript", "Tailwind CSS", "React Toastify"],
    liveLink: "https://devstack-nader.vercel.app/",
    githubLink: "https://github.com/naderarrahman/devstack",
    challenges: "Managing real-time state for adding and removing technologies efficiently, preventing duplicates in the array, and ensuring smooth toast notifications for every user interaction.",
    improvements: "Implementing local storage to persist the selected tech stack across sessions, adding a search function to filter technologies, and introducing a dark mode for better accessibility.",
    features: [
      "Interactive technology selection with visual indicators",
      "Real-time add/remove to personal stack",
      "Duplicate prevention logic for technologies",
      "Toast notifications for instant user feedback",
      "Clean UI with modern gradient styling",
      "Sticky navigation and fully reusable components"
    ]
  },
    
]