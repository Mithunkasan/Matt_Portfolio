import { Service, Project, Office, OfficialWebsite, InternalProduct, ProcessStage, Testimonial, FAQItem } from "@/types/portfolio";

export const companyDetails = {
  name: "Matt Engineering Solutions",
  email: "info@mattengineeringsolutions.com",
  phone: "+91 7305197833",
  address: "3rd Floor, Pillars Gate, Vadasery, Kanyakumari District, Tamil Nadu, 629001",
  foundingYear: 2018,
  getYearsOfExperience: () => {
    return new Date().getFullYear() - 2018;
  },
  countriesServed: ["India", "UAE", "Libya", "Finland", "United Kingdom"],
  highlights: [
    { title: "Global Clients", description: "Trusted partner for businesses across 5+ countries." },
    { title: "International Projects", description: "Successfully delivered cross-border software solutions." },
    { title: "5 Strategic Offices", description: "Located in Kanyakumari, Thuckalay, Ernakulam, and university campuses." },
    { title: "Experienced Team", description: "Engineers specialized in modern frontend, backend, and cloud stacks." },
    { title: "Modern Technologies", description: "Building with Next.js, React, Node.js, PostgreSQL, and AWS." },
    { title: "Client Satisfaction", description: "Dedicated to exceeding expectations with premium digital quality." },
    { title: "Scalable Solutions", description: "High-performance architecture ready for enterprise scaling." },
    { title: "Long Term Support", description: "Post-launch maintenance, API updates, and cloud monitoring." },
  ]
};

export const servicesData: Service[] = [
  {
    id: "web-dev",
    title: "Website Development",
    description: "Premium, responsive, SEO-optimized corporate websites with custom designs and fast-loading pages.",
    icon: "Globe"
  },
  {
    id: "web-apps",
    title: "Web Applications",
    description: "High-performance, interactive, and database-driven web applications built with Next.js and TypeScript.",
    icon: "Cpu"
  },
  {
    id: "enterprise",
    title: "Enterprise Software",
    description: "Robust, scalable, and secure software applications customized for complex business operations.",
    icon: "Shield"
  },
  {
    id: "ecommerce",
    title: "Ecommerce Development",
    description: "Feature-rich online stores with secure payment integration, product catalogs, and custom admin portals.",
    icon: "ShoppingCart"
  },
  {
    id: "automation",
    title: "Business Automation",
    description: "Automate repetitive daily tasks, reporting workflows, and standard operations to save time and reduce costs.",
    icon: "Zap"
  },
  {
    id: "cloud-apps",
    title: "Cloud Applications",
    description: "Cloud-native application development, migration, and optimization using AWS and serverless deployment.",
    icon: "Cloud"
  },
  {
    id: "ui-ux",
    title: "UI UX Design",
    description: "Stunning, modern user interfaces combined with intuitive user journeys to deliver maximum engagement.",
    icon: "Palette"
  },
  {
    id: "maintenance",
    title: "Maintenance & Support",
    description: "Proactive monitoring, bug resolutions, performance optimization, and updates for long-term reliability.",
    icon: "Settings"
  },
  {
    id: "api-dev",
    title: "API Development",
    description: "Custom RESTful and GraphQL API design, development, and third-party API integration.",
    icon: "Link2"
  },
  {
    id: "db-design",
    title: "Database Design",
    description: "Structured, highly optimized, and secure database schemas with query tuning for maximum performance.",
    icon: "Database"
  },
  {
    id: "admin-dashboards",
    title: "Admin Dashboards",
    description: "Feature-packed, visual control panels for managing application data, users, and tracking statistics.",
    icon: "LayoutDashboard"
  },
  {
    id: "crm",
    title: "Custom CRM Solutions",
    description: "Tailored customer relationship management tools to manage sales pipelines, customer interactions, and leads.",
    icon: "Users"
  },
  {
    id: "erp",
    title: "ERP Solutions",
    description: "All-in-one resource planning systems to integrate finances, human resources, inventory, and operations.",
    icon: "Briefcase"
  },
  {
    id: "landing-pages",
    title: "Modern Landing Pages",
    description: "Ultra-fast, high-converting, single-page marketing sites designed with stunning animations.",
    icon: "MousePointer"
  }
];

export const techStackData = {
  frontend: [
    { name: "Next.js", icon: "Nextjs" },
    { name: "React", icon: "React" },
    { name: "TypeScript", icon: "TypeScript" },
    { name: "Tailwind CSS", icon: "Tailwind" }
  ],
  backend: [
    { name: "Node.js", icon: "Nodejs" },
    { name: "Express", icon: "Express" },
    { name: "Prisma ORM", icon: "Prisma" }
  ],
  databases: [
    { name: "PostgreSQL", icon: "PostgreSQL" },
    { name: "MySQL", icon: "MySQL" },
    { name: "MongoDB", icon: "MongoDB" }
  ],
  cloud: [
    { name: "Vercel", icon: "Vercel" },
    { name: "AWS", icon: "AWS" },
    { name: "Firebase", icon: "Firebase" }
  ],
  tools: [
    { name: "Git", icon: "Git" },
    { name: "GitHub", icon: "GitHub" },
    { name: "Figma", icon: "Figma" },
    { name: "Docker", icon: "Docker" }
  ]
};

export const projectsData: Project[] = [
  {
    title: "Matt Digital Marketing (DMM)",
    country: "Global",
    category: "AI-Powered Digital Marketing Platform",
    website: "https://www.mattengineeringsolutions.com/",
    description: "An intelligent digital marketing platform developed by Matt AI Solutions helping businesses plan, organize, execute, and optimize marketing through AI-powered 30-day strategy generation and centralized campaign management.",
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "PostgreSQL"],
    image: "marketing"
  },
  {
    title: "Nanjil Varankal",
    country: "India",
    category: "Matrimony Platform",
    website: "https://www.nanjilvarankal.com/",
    description: "A modern matrimony platform connecting families with an intuitive user experience, advanced matching filters, and secure profile management.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    image: "matrimony"
  },
  {
    title: "Franchise Coach Landing Page",
    country: "India",
    category: "Business Coaching",
    website: "https://francise-nu.vercel.app/",
    description: "Professional landing page designed for a leading business coach helping entrepreneurs build and scale successful franchise operations.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "franchise"
  },
  {
    title: "Koti Cleaning",
    country: "Finland",
    category: "Cleaning Agency",
    website: "https://koti-cleaning.vercel.app/",
    description: "Corporate website for a Finland-based cleaning agency featuring a modern design, service offerings, booking queries, and local customer engagement.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "cleaning"
  },
  {
    title: "Orange Surgical",
    country: "India",
    category: "Ecommerce",
    website: "https://orangematt.vercel.app/",
    description: "Complete ecommerce platform developed for a surgical equipment supplier with an expansive product catalog, checkout, and inventory tracking.",
    technologies: ["React", "Express", "MongoDB", "Tailwind CSS", "Node.js"],
    image: "ecommerce"
  },
  {
    title: "IST Journal",
    country: "Libya",
    category: "Academic Journal",
    website: "https://ist-journal.vercel.app/",
    description: "Professional journal publication platform designed for academic publishing, manuscript submission, reviewer workflows, and issue archiving.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma"],
    image: "journal"
  },
  {
    title: "VLSI Verilog Testbench System",
    country: "Global",
    category: "AI & Hardware Verification",
    website: "#contact",
    description: "AI-accelerated hardware verification platform that automates testbench generation, simulation stimulus synthesis, and coverage closure for Verilog RTL circuits.",
    technologies: ["Verilog", "Python", "Deep Learning", "EDA Tooling", "FPGA"],
    image: "/VLSI_img.jpeg"
  },
  {
    title: "Brain Tumor AI Diagnostic System",
    country: "Global",
    category: "Medical AI & Computer Vision",
    website: "#contact",
    description: "Deep learning computer vision system utilizing convolutional neural networks (CNNs) for automated detection, segmentation, and classification of brain tumors from MRI scans.",
    technologies: ["PyTorch", "CNN", "ResNet", "MRI Segmentation", "FastAPI"],
    image: "/braintum_img.jpeg"
  },
  {
    title: "AI Nutrient Calculator",
    country: "Global",
    category: "Computer Vision & Dietary Intelligence",
    website: "#contact",
    description: "Real-time dietary intelligence platform that analyzes meal photographs using computer vision and depth estimation to calculate macro and micronutrients instantly.",
    technologies: ["Computer Vision", "YOLOv8", "TensorFlow", "FastAPI", "React"],
    image: "/AI_nutrient.jpeg"
  },
  {
    title: "Smart AI Backorder Prediction",
    country: "Global",
    category: "Predictive Analytics & Supply Chain",
    website: "#contact",
    description: "Enterprise machine learning model that analyzes historical supply chain signals, lead times, transit delays, and inventory fluctuations to forecast stockouts accurately.",
    technologies: ["Python", "XGBoost", "LightGBM", "Scikit-Learn", "Time Series"],
    image: "/smartback_pred.jpeg"
  },
  {
    title: "E-Commerce Fraud Transaction Identification",
    country: "Global",
    category: "FinTech & Fraud Detection",
    website: "#contact",
    description: "Real-time fraud prevention engine identifying fraudulent payment behaviors and anomalous transaction patterns with ultra-low latency and minimal false positives.",
    technologies: ["Python", "Isolation Forest", "Autoencoders", "Graph ML", "Kafka"],
    image: "/ecom_fraud.jpeg"
  }
];

export const officesData: Office[] = [
  {
    type: "Head Office",
    title: "Tamil Nadu (Kanyakumari)",
    address: [
      "3rd Floor, Pillars Gate",
      "Vadasery, Kanyakumari District",
      "Tamil Nadu, India",
      "Pin: 629001"
    ],
    phone: "+91 7305197833",
    email: "info@mattengineeringsolutions.com",
    illustration: "head-office"
  },
  {
    type: "Branch Office",
    title: "Kerala (Ernakulam)",
    address: [
      "1st Floor, Quality Bakers",
      "HMT Junction, Kalamassery",
      "Kerala, India",
      "Pin: 683104"
    ],
    phone: "+91 9486178103"
  },
  {
    type: "Branch Office",
    title: "Tamil Nadu (Thuckalay)",
    address: [
      "IOB Bank Building",
      "Near Bus Stand, Thuckalay",
      "Tamil Nadu, India",
      "Pin: 629175"
    ],
    phone: "+91 9486178103"
  },
  {
    type: "Campus Office",
    title: "Tamil Nadu (Aralvoimozhi)",
    address: [
      "DMI Engineering College",
      "Aralvoimozhi",
      "Tamil Nadu, India",
      "Pin: 629301"
    ],
    phone: "+91 9486178103"
  },
  {
    type: "Campus Office",
    title: "Joy University",
    address: [
      "Joy University Campus",
      "Ramanathapuram",
      "Tamil Nadu, India"
    ],
    phone: "+91 9486178103",
    illustration: "joy-university"
  }
];

export const officialWebsites: OfficialWebsite[] = [
  {
    title: "Matt AI Solutions",
    url: "https://mattaisolutions.com/",
    description: "Pioneering AI-driven business intelligence, generative bots, and machine learning software.",
    backgroundImage: "/img11.png"
  },
  {
    title: "Matt Engineering Solutions",
    url: "https://www.mattengineeringsolutions.com/",
    description: "Official global corporate site showcasing customized development, web, and enterprise solutions.",
    backgroundImage: "/img10.png"
  },
  {
    title: "Matt R&D",
    url: "https://www.mattrd.com/",
    description: "Research & Development wing focused on hardware-software integrations and next-gen tech prototypes.",
    backgroundImage: "/img9.png"
  },
  {
    title: "Matt Scholar",
    url: "https://mattscholar.com/",
    description: "Academic services, publishing platforms, journal configurations, and researcher databases.",
    backgroundImage: "/img8.png"
  },
  {
    title: "Matt Courses",
    url: "https://matt-courses-cqql.vercel.app/",
    description: "Advanced Learning Management System offering coding bootcamps and business certifications.",
    backgroundImage: "/img7.png"
  },
  {
    title: "Matt Project Solutions",
    url: "https://matt-project-solutions-eight.vercel.app/",
    description: "Client portal for tracking live development progress, design handoffs, and software deliverables.",
    backgroundImage: "/img6.png"
  }
];

export const internalProducts: InternalProduct[] = [
  {
    title: "Matt Billing Software",
    url: "https://matt-billing-software.vercel.app/login",
    description: "Cloud-based enterprise invoicing, real-time GST computation, inventory integration, and ledger generation.",
    backgroundImage: "/img13.png"
  },
  {
    title: "Matt Employee Management",
    url: "https://matt-employee-site.vercel.app/login",
    description: "Internal business application tracking attendance, automated timesheets, payroll systems, and KPI performance.",
    backgroundImage: "/img12.png"
  }
];

export const processStages: ProcessStage[] = [
  {
    step: 1,
    title: "Requirement Analysis",
    description: "Collaborating with stakeholders to map business goals and define absolute project specifications."
  },
  {
    step: 2,
    title: "Strategic Planning",
    description: "Architecting software design, picking technological frameworks, and defining milestones."
  },
  {
    step: 3,
    title: "UI & UX Design",
    description: "Crafting modern, user-friendly high-fidelity Figma prototypes and user flows."
  },
  {
    step: 4,
    title: "Agile Development",
    description: "Writing clean, modular, and optimized code with continuous integration and reviews."
  },
  {
    step: 5,
    title: "Rigorous Testing",
    description: "Conducting automated, manual, unit, and end-to-end load testing to guarantee bug-free stability."
  },
  {
    step: 6,
    title: "Deployment & Launch",
    description: "Configuring cloud infrastructures (AWS/Vercel) for high availability and zero-downtime launches."
  },
  {
    step: 7,
    title: "Support & Scaling",
    description: "24/7 server monitoring, performance tuning, and updates for continuous expansion."
  }
];

export const testimonialsData: Testimonial[] = [
  {
    name: "Aarne Koskinen",
    role: "Operational Director",
    company: "Koti Cleaning Agency",
    country: "Finland",
    content: "Matt Engineering Solutions developed a bespoke booking app that streamlined our service operations. Their understanding of responsive design, localization, and high-performance frontend was exceptional.",
    rating: 5
  },
  {
    name: "Sanjay Krishnan",
    role: "Founder",
    company: "Nanjil Matrimonials",
    country: "India",
    content: "The matrimony platform they built is fast, secure, and incredibly easy for our users to navigate. Their database architecture has scaled seamlessly as our user base multiplied.",
    rating: 5
  },
  {
    name: "Dr. Mohamed Al-Mabrouk",
    role: "Chief Editor",
    company: "IST Academic Press",
    country: "Libya",
    content: "Publishing research requires extreme precision. The IST Journal portal developed by Matt Engineering Solutions automated manuscript management, reviews, and issues publication beautifully.",
    rating: 5
  },
  {
    name: "Sarah Jenkins",
    role: "Marketing Director",
    company: "Franchise Catalyst",
    country: "United Kingdom",
    content: "Our landing page is converting at record rates thanks to the lightning-fast load times and interactive animations created by the team. Their attention to detail was top-notch.",
    rating: 5
  },
  {
    name: "Faisal Al-Mansoori",
    role: "VP of Product",
    company: "Apex Retail Solutions",
    country: "UAE",
    content: "We automated our entire billing and logistics workflow with their custom ERP and SaaS applications. They are our go-to engineering partners for all international software solutions.",
    rating: 5
  }
];

export const faqsData: FAQItem[] = [
  {
    question: "What custom development services do you offer?",
    answer: "We offer end-to-end custom software services including website development, web applications, enterprise software (ERP/CRM), ecommerce platforms, cloud infrastructure design, API development, and business workflow automation."
  },
  {
    question: "Which countries are your clients located in?",
    answer: "We support businesses globally, with active long-term partnerships and projects delivered for clients in India, UAE, Finland, Libya, and the United Kingdom."
  },
  {
    question: "Do you build enterprise-grade secure applications?",
    answer: "Yes. Security is our absolute priority. We implement robust JWT/OAuth authorization, end-to-end encryption, SQL/NoSQL injection preventions, secure API design, and follow ISO/OWASP compliance guidelines."
  },
  {
    question: "What is your typical development process?",
    answer: "We use an Agile methodology broken into 7 steps: Requirement Analysis, Strategic Planning, UI/UX Design, Development, Testing, Deployment, and Support/Scaling. We keep clients updated at every milestone."
  },
  {
    question: "How do you handle post-deployment support and maintenance?",
    answer: "We offer dedicated long-term support agreements covering cloud monitoring, API security patching, database optimization, content updates, and server scale management."
  }
];
