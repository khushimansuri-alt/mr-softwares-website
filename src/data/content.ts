import {
  Cloud,
  Activity,
  Code2,
  MonitorSmartphone,
  ShoppingCart,
  Smartphone,
  Cpu,
  Globe,
  Network,
  GraduationCap,
  Scale,
  Landmark,
  Building2,
  type LucideIcon,
} from "lucide-react";

/**
 * All copy below is taken from https://mrsoftwares.in/ (home, about-us, contact, case-studies,
 * portfolio, project pages, toll-sudhar, careers, policies). Light grammar / spelling fixes only.
 * See CONTENT_NOTES.md for inconsistencies found on the original website.
 */

export const company = {
  name: "MR Softwares",
  tagline: "We provide solutions, to all your tech problems",
  address: "10, Madan Bhawan, Shanku Marg, Freegunj, Ujjain (MP) – 456010",
  email: "info@mrsoftwares.in",
  tollFree: "1800-212-8088",
  tollFreeHref: "tel:18002128088",
  phones: [
    { label: "+91 7000152335", href: "tel:+917000152335" },
    { label: "+91 8269244088", href: "tel:+918269244088" },
    { label: "+91 0734 3591218", href: "tel:+917343591218" },
  ],
  whatsapp: "https://wa.me/919981156525",
  whatsappChat: "https://api.whatsapp.com/send/?phone=919981156525&text&app_absent=0",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Madan+Bhawan+Shanku+Marg+Freegunj+Ujjain",
  hours: "9 AM – 7 PM IST (+5:30 GMT) support",
};

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/mrsoftwares/" },
  { label: "Instagram", href: "https://www.instagram.com/mr_softwares/" },
  { label: "WhatsApp", href: "https://wa.me/919981156525" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCJgJbIiJnUmItIkbO7hnwbw" },
  { label: "LinkedIn", href: "https://in.linkedin.com/company/mr-softwares" },
  { label: "Behance", href: "https://www.behance.net/mrsoftwares" },
  { label: "Dribbble", href: "https://dribbble.com/MRSoftwares" },
  { label: "Freelancer", href: "https://www.freelancer.com/u/MRsoftwares" },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  long: string;
  points: string[];
  related: string[]; // project slugs / product slugs
};

export const services: Service[] = [
  {
    slug: "cloud-development",
    title: "Cloud Development",
    icon: Cloud,
    short:
      "Specialists in managing and deploying cloud infrastructure at the best cost with 99.97% availability.",
    long: "Our team specialises in managing and deploying cloud infrastructure with the best cost and 99.97% availability. Our applications and web apps are hosted online on cloud servers, and our managed software is deployed as functional binaries on a cloud server with login credentials shared with you.",
    points: [
      "Cloud infrastructure management & deployment",
      "99.97% availability",
      "Cost-effective hosting for web apps and websites",
      "AWS Cloud expertise (see our Fluid.live engagement)",
    ],
    related: ["fluidonomics", "treehouse-education-accessories"],
  },
  {
    slug: "managed-it-solutions",
    title: "Managed IT Solutions",
    icon: Activity,
    short:
      "As a service provider we ensure your business is live at all times, with no downtime at all.",
    long: "We, as a service provider, ensure that your business is live at all times, with no downtime at all. From managed software development and staff augmentation to server upkeep and content upload services, we keep your digital operations running while you focus on your business.",
    points: [
      "Always-on service for your business",
      "Staff augmentation & managed software development",
      "Remote training and support after deployment",
      "Maintenance: server upkeep and content upload services",
    ],
    related: ["fluidonomics"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    icon: Code2,
    short:
      "We understand your needs – your software should complement your business and help you grow at your own pace.",
    long: "We understand your needs, and your websites and software should complement your business needs and help you grow at your own pace. Every business is unique – we understand your requirement and build solutions around it, with custom development charged as per scope.",
    points: [
      "Python, Java / Spring Boot and Data Sciences expertise",
      "Solutions tailored to your requirements",
      "Packages and plans to fit your needs",
      "Custom development charged on scope",
    ],
    related: ["fluidonomics", "treehouse-education-accessories"],
  },
  {
    slug: "web-development",
    title: "Web Development",
    icon: MonitorSmartphone,
    short:
      "Customer-facing web development – websites that complement your business and put you where customers search.",
    long: "Our services involve customer web development. 80% of mobile phone users search for a business online before any purchases – we help you build a website that gives your business the presence it needs. Web apps are hosted online and, if your requirement says so, can also go live on the iOS and Android markets.",
    points: [
      "Websites for schools, colleges, enterprises and institutions",
      "200+ websites worked on – actively managed or hosted by us",
      "Domain, hosting and maintenance handled for you",
      "Web apps that can also go live on iOS and Android",
    ],
    related: ["globalchamps", "kca", "ait", "uips", "muskan"],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    icon: ShoppingCart,
    short:
      "The perfect online store – a mini ERP for you and a shop for your customers.",
    long: "We can help you create the perfect online store that can serve as a mini ERP for you and a shop for customers. For Treehouse, this meant a WooCommerce solution to cross-sell uniforms and other related products alongside their education network.",
    points: [
      "Online stores that double as a mini ERP",
      "WooCommerce solutions for cross-selling",
      "Integrated payment gateway support (client's choice of partner)",
      "Online fee collection integrations",
    ],
    related: ["treehouse-education-accessories"],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    icon: Smartphone,
    short:
      "Android & iOS apps. We can help you plan your next successful IAAS / PAAS / SAAS product.",
    long: "Every business is unique, and we have a package that suits you. We can help you plan your next successful IAAS/PAAS/SAAS product, and take web apps live on the iOS and Android markets. Over 150 apps have been made live on the Play Store, including SCS with 10,000+ installs.",
    points: [
      "Android and iOS app development",
      "150+ apps made live on the Play Store",
      "IAAS / PAAS / SAAS product planning",
      "Branded school apps with GPS bus tracking and fee payments",
    ],
    related: ["eschool", "scs", "toll-sudhar"],
  },
  {
    slug: "iot-development",
    title: "IoT Development",
    icon: Cpu,
    short:
      "IoT devices are the new wave of technology every organisation wants to ride. We help firms sail on it smoothly.",
    long: "IoT devices are the new wave of technology every organisation wants to ride. We help firms to smoothly sail on the IoT wave – from biometric attendance (face, fingerprint and RFID) that feeds directly into HR and payroll, to GPS integration and real-time bus tracking for school transport.",
    points: [
      "Biometric attendance: face, fingerprint and RFID",
      "GPS integration & real-time bus tracking",
      "Consolidated attendance and salary reports",
      "Staff & HR management for factories and institutions",
    ],
    related: ["staff-attendance-and-hr-management", "treehouse-education-accessories"],
  },
  {
    slug: "domain-management",
    title: "Domain Management",
    icon: Globe,
    short:
      "A domain is your address on the internet – we manage it for you so you can focus on your business.",
    long: "A domain is your address on the internet. We manage that for you so that you can focus on your business. On exit, domains are transferred to a GoDaddy account provided by you, as per our terms.",
    points: [
      "Domain registration and renewals",
      "Hosting alongside your domain",
      "Transfer support when you wish to move",
      "One less thing to worry about",
    ],
    related: [],
  },
  {
    slug: "erp-crm-solutions",
    title: "ERP & CRM Solutions",
    icon: Network,
    short:
      "Custom web-based CRM / ERP interfaces – like a scalable ERP connecting a nationwide school network.",
    long: "We develop custom web-based CRM/ERP interfaces. For Treehouse, we built an ERP for schools that connects the complete network of branches spread across India, along with an integrated CRM to manage daily classes and take online fees.",
    points: [
      "Custom web-based CRM / ERP interfaces",
      "Scalable ERP for nationwide school networks",
      "Integrated CRM for classes and online fees",
      "HR, attendance and payroll management",
    ],
    related: ["treehouse-education-accessories", "shramdoot", "eschool"],
  },
];

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  url: string;
  urlLabel: string;
  logo: string;
  accent: string; // tailwind gradient classes
  platforms?: string;
};

export const products: Product[] = [
  {
    slug: "eschool",
    name: "eSchool",
    category: "School Management Software",
    tagline: "Keep parents informed, happy and impressed.",
    description:
      "Online school management system – an Android / Apple / Windows app which helps keep the parents informed, happy, and impressed.",
    features: [
      "Android, Apple and Windows apps",
      "Real-time school bus tracking (Track Bus feature)",
      "School fee payments through a partner payment gateway",
      "Branded for each school – the school's logo and name appear in the app",
    ],
    url: "https://eschoolapp.in/",
    urlLabel: "eschoolapp.in",
    logo: "eschool",
    accent: "from-brand-500 to-accent-cyan",
    platforms: "Android · Apple · Windows",
  },
  {
    slug: "scs",
    name: "SCS",
    category: "Court Causelist Application",
    tagline: "Get High Court Causelist on your mobile!",
    description:
      "Get High Court Causelist on your mobile! A revolutionary app for Indian High Court causelist information and case management.",
    features: [
      "High Court causelist information on your mobile",
      "Case management for legal professionals",
      "10,000+ installs on the SCS app",
      "Built for India's legal community",
    ],
    url: "https://scsapp.in/",
    urlLabel: "scsapp.in",
    logo: "scs",
    accent: "from-accent-violet to-brand-500",
    platforms: "Android",
  },
  {
    slug: "shramdoot",
    name: "Shramdoot",
    category: "Human Resource Management System",
    tagline: "Streamline employee management and HR operations.",
    description:
      "A comprehensive Human Resource Management System designed to streamline employee management and HR operations. It empowers organisations with tools for efficient attendance tracking, payroll processing, leave management, performance reviews, and compliance, ensuring a seamless experience for both employees and HR professionals.",
    features: [
      "Attendance tracking",
      "Payroll processing",
      "Leave management",
      "Performance reviews",
      "Compliance",
    ],
    url: "https://shramdoot.in/",
    urlLabel: "shramdoot.in",
    logo: "shramdoot",
    accent: "from-accent-cyan to-brand-600",
  },
  {
    slug: "waahapp",
    name: "WaaHapp",
    category: "WhatsApp Marketing Platform",
    tagline: "Personalised messaging, intelligent scheduling, rich media.",
    description:
      "WaahApp is a cutting-edge WhatsApp marketing platform designed to empower businesses with personalised messaging, intelligent scheduling, and rich media sharing. It offers advanced analytics, seamless automation, and cost-effective campaigns, enabling businesses to enhance customer interactions and drive exceptional growth effortlessly.",
    features: [
      "Personalised messaging",
      "Intelligent scheduling",
      "Rich media sharing",
      "Advanced analytics",
      "Seamless automation & cost-effective campaigns",
    ],
    url: "https://waahapp.in/",
    urlLabel: "waahapp.in",
    logo: "waahapp",
    accent: "from-emerald-400 to-accent-cyan",
  },
];

/* ------------------------------------------------------------------ */
/* Portfolio                                                           */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string;
  path: string; // route (original slugs preserved)
  name: string;
  short: string;
  description: string;
  category: "Education" | "Business & Enterprises" | "IoT & HR" ;
  image: string;
  logo?: string;
  fit?: "cover" | "contain";
  external?: string;
  externalLabel?: string;
};

export const projects: Project[] = [
  {
    slug: "treehouse-education-accessories",
    path: "/treehouse-education-accessories",
    name: "Treehouse Education & Accessories",
    short:
      "One of the leading providers of pre-school education services in India, operating the largest number of self-operated pre-schools.",
    description:
      "We are one of the leading providers of pre-school education services in India operating largest no. of self-operated pre-schools.",
    category: "Education",
    image: "th-case",
    logo: "treehouse-logo",
    fit: "contain",
    external: "https://treehouseplaygroup.net/",
    externalLabel: "treehouseplaygroup.net",
  },
  {
    slug: "nitiraj-engineers",
    path: "/nitiraj-engineers",
    name: "Nitiraj Engineers",
    short:
      "Established in 1989, one of the leading manufacturers of Electronic Weighing Scales and Systems and Digital Fare Meters.",
    description:
      "Nitiraj Engineers Ltd., established in 1989, is one of the leading manufacturers of Electronic Weighing Scales and Systems and Digital Fare Meters.",
    category: "Business & Enterprises",
    image: "nitiraj",
    logo: "nitiraj",
    fit: "cover",
  },
  {
    slug: "fluidonomics",
    path: "/fluidonomics",
    name: "Fluidonomics",
    short:
      "An IT-solutions company with a modern techno-creative fluid blend as its principle.",
    description:
      "An IT-Solutions company with modern techno-creative fluid blend as its principle. Developing economically feasible, artistically adaptable, and technically cutting-edge solutions as its focus.",
    category: "Business & Enterprises",
    image: "fluid",
    logo: "fluid",
    fit: "contain",
  },
  {
    slug: "staff-attendance-and-hr-management",
    path: "/staff-attendance-and-hr-management",
    name: "HR & Staff Management",
    short:
      "IoT-powered biometric attendance and HR management for factories and institutions.",
    description:
      "IoT devices are the new wave of technology every organization wants to ride. We help firms to smoothly sail on the IoT wave.",
    category: "IoT & HR",
    image: "hr",
    fit: "cover",
  },
  {
    slug: "globalchamps",
    path: "/projects/globalchamps",
    name: "Global Champs",
    short:
      "Quality education that is fun and enjoyable for children across the world, at an affordable fee structure.",
    description:
      "To provide quality education that is fun and enjoyable for children across the world, at an affordable fee structure.",
    category: "Education",
    image: "globalchamps",
    fit: "cover",
    external: "https://theglobalchamps.com/",
    externalLabel: "theglobalchamps.com",
  },
  {
    slug: "kca",
    path: "/projects/kca",
    name: "KCA – Kadambini Children's Academy",
    short:
      "A society with successful children in whatever field they wish to choose, blended with quality education and moral values.",
    description:
      "We see a society with successful children in whatever field they wish to choose, blended with quality education and moral values.",
    category: "Education",
    image: "kca",
    fit: "cover",
    external: "https://kadambinichildrensacademy.com/",
    externalLabel: "kadambinichildrensacademy.com",
  },
  {
    slug: "ait",
    path: "/projects/ait",
    name: "AIT – Alpine Institute of Technology",
    short:
      "Established in 2007 on a 10-acre green campus with more than 50 modern laboratories.",
    description:
      "Alpine Institute of Technology was established in 2007 on 10 acres of green campus. Its building is built on more than 2 lakh square feet of land with more than 50 modern laboratories.",
    category: "Education",
    image: "ait",
    fit: "cover",
    external: "https://alpineujjain.com",
    externalLabel: "alpineujjain.com",
  },
  {
    slug: "uips",
    path: "/projects/uips",
    name: "UIPS – Ujjain Institute of Pharmaceutical Sciences",
    short: "Conducting B.Pharm, a graduate programme in Pharmacy, since 2006.",
    description:
      "Ujjain Institute of Pharmaceutical Sciences (UIPS) is conducting B.Pharm, a graduate programme in Pharmacy since 2006.",
    category: "Education",
    image: "uips",
    fit: "cover",
    external: "https://uipsujjain.com",
    externalLabel: "uipsujjain.com",
  },
  {
    slug: "muskan",
    path: "/projects/muskan",
    name: "Muskan International School",
    short:
      "Inculcating values and traditions into students since the beginning of their journey.",
    description:
      "At Muskan International School, we thrive to inculcate values and traditions into our students since the beginning of their journey.",
    category: "Education",
    image: "muskan",
    fit: "cover",
    external: "http://muskanschool.in/",
    externalLabel: "muskanschool.in",
  },
];

/** Original case-study detail copy for the pages that had one on the live site */
export const caseStudies: Record<
  string,
  {
    eyebrow: string;
    headline: string;
    intro?: string;
    blocks: { title: string; body?: string; items?: string[] }[];
    links?: { label: string; url: string; note?: string }[];
    gallery?: string[];
    tags?: string[];
    cta?: string;
  }
> = {
  "treehouse-education-accessories": {
    eyebrow: "Case Study",
    headline: "Treehouse Education & Accessories",
    intro:
      "Treehouse Education & Accessories is an NSE-listed company that required a multilevel solution for their business. They have a well-connected ecosystem that has a uniform & kit vendor, and a network of high schools and playschools that required an online face and an automated school management solution – up to the point of implementation of IoT for their transport vehicles.",
    blocks: [
      {
        title: "Requirements for the website project",
        items: [
          "Online business presence with a separate Android application",
          "An integrated CRM to manage daily classes and take online fees",
          "WooCommerce solution to cross-sell uniform and other related products",
          "A scalable platform for online pre-school and extra classes",
        ],
      },
      {
        title: "Requirements for the online web project",
        items: [
          "Online front-face for all the branches",
          "A scalable ERP for all their nationwide school network",
          "A platform that supports GPS integration and real-time bus tracking, and conducts daily activities with a branded application on both iOS and Android",
        ],
      },
      {
        title: "An ERP for schools",
        body: "That connects the complete network of branches spread across India.",
      },
    ],
    links: [
      { label: "Treehouse Play Group", url: "https://treehouseplaygroup.net/", note: "Treehouseplaygroup.net" },
      { label: "Treehouse Edu. & Accessories", url: "https://treehouseonline.in/", note: "Treehouseonline.in" },
      { label: "Treehouse High School", url: "https://treehousehighschool.com/", note: "Treehousehighschool.com" },
    ],
    gallery: ["th-case", "th-web"],
    tags: ["ERP", "CRM", "WooCommerce", "IoT", "iOS & Android", "GPS tracking"],
  },
  fluidonomics: {
    eyebrow: "Case Study · Pune",
    headline: "Fluid.live – Staff Augmentation & Managed Software Development",
    intro:
      "Koregaon Park, Pune – India. 'Fluidonomics', now known as Fluid.Live, is a company that develops simple, adaptable and cutting-edge solutions while staying economical within the well-set limits of its clients – founded by Deepesh Sodhi and Rahul Khandelwal. The firm deals in establishing online identities for brands, lead-generation web development and running social media campaigns.",
    blocks: [
      {
        title: "Problem statement",
        body: "As an industry-wide practice, sometimes multiple firms collaborate to work on complex projects. Fluid.Live wanted expertise on a few tech stacks and wanted some people to work remotely with their team to expedite the delivery of the product and its maintenance.",
      },
      {
        title: "Digital solutions",
        body: "We are helping them by recruiting and training SDEs to fulfil contracts on a short-term or mid-term timeline. All of the standard recruitment and nurturing steps are taken care of remotely to ensure Fluid.Live can deliver on correct timelines.",
      },
    ],
    tags: ["Python", "Java / Spring Boot", "AWS Cloud", "Data Sciences"],
    cta: "Key development areas",
  },
  "staff-attendance-and-hr-management": {
    eyebrow: "Case Study · IoT & HR",
    headline: "Staff Attendance & HR Management",
    intro:
      "IoT devices are the new wave of technology every organisation wants to ride. We help firms to smoothly sail on the IoT wave – with biometric-first staff management.",
    blocks: [
      {
        title: "Brothers Fine Garments – Staff & attendance management for a factory",
        body: "Brothers Fine Garments is a generation-old garment manufacturer based in Bijainagar, Rajasthan. It makes ready-made garments and needed to track every worker's attendance and create salaries for the workforce. They wanted a simple and robust system to manage reports. The workforce diligently marks attendance via a biometric machine that can capture attendance via face, fingerprint and RFID. The application sends a consolidated attendance report and instantly lets employees mark leaves. The solution consisted of one biometric device for 50 employees.",
      },
      {
        title: "Shri Mahakaleshwar Bhakta Niwas, Ujjain – Staff & attendance management for a resthouse",
        body: "Bhakta Niwas by Shri Madhav Seva Nyas is a heritage resthouse near Shri Mahakaleshwar temple, Ujjain. It has always looked forward to adapting modern and newer ways to stay relevant to every generation, and wanted a reliable and secure system to track the attendance and salaries of all employees based on their attendance with different shifts. We enabled them to mark attendance via biometric devices, helped them register all the employees, and trained them to enrol and manage new employees. They can take out consolidated salary reports and see the deductions made towards contribution to the ESIC and PPF accounts.",
      },
    ],
    gallery: ["hr"],
    tags: ["Biometric", "Face · Fingerprint · RFID", "Payroll reports", "ESIC & PPF"],
  },
  "nitiraj-engineers": {
    eyebrow: "Client Project",
    headline: "Nitiraj Engineers",
    intro:
      "Nitiraj Engineers Ltd., established in 1989, is one of the leading manufacturers of Electronic Weighing Scales and Systems and Digital Fare Meters.",
    blocks: [],
    tags: ["Manufacturing", "Electronic Weighing Scales", "Digital Fare Meters"],
  },
};

export const fluidAreas = [
  {
    title: "Python",
    img: "python",
    body: "Python is the preferred language for development for many big-scale projects. Our expertise in Python development lets us cradle projects of all sizes.",
  },
  {
    title: "Java / Spring Boot",
    img: "java",
    body: "Spring Framework enables developers to create modular applications with individual components ideal for microservices and distributed network applications.",
  },
  {
    title: "AWS Cloud",
    img: "aws",
    body: "AWS is a broadly adopted cloud platform offering multiple services globally from data centres. AWS helps clients scale up and down as per the moment's need.",
  },
  {
    title: "Data Sciences",
    img: "",
    body: "Our team loves art, and taking meaningful information out of bulk data is nothing less than art. We practise that art.",
  },
];

/* ------------------------------------------------------------------ */
/* Clients, testimonials, industries, milestones                       */
/* ------------------------------------------------------------------ */

export const clients = [
  { img: "client1", alt: "Treehouse Playgroup & Nursery logo" },
  { img: "client2", alt: "Aatmdeep logo – eCommerce website, India" },
  { img: "client3", alt: "Virgin Mary School, Ujjain logo – CBSE compliant website development" },
  { img: "client4", alt: "Takshshela Junior College (TJC), Ujjain logo" },
  { img: "client5", alt: "Neuron Labs – Learning by doing logo" },
  { img: "client6", alt: "HS 1937 school logo" },
];

export const testimonials = [
  {
    quote:
      "I had the pleasure of working with MRSoftwares on a custom software project, and I can confidently say they are the best software developers in India. Their team was highly skilled, and they delivered the project within the given timeframe and budget. I was impressed with their attention to detail and willingness to go above and beyond to ensure the project's success. I highly recommend MRSoftwares for any software development needs.",
    name: "SV Sadavarte",
    role: "Lawyer, Mumbai High Court",
  },
  {
    quote:
      "I hired MRSoftwares to develop a custom software solution for my business, and I must say I was blown away by their professionalism and expertise. Their team understood my requirements and delivered a high-quality solution that exceeded my expectations. They were also very responsive to my queries and provided timely updates throughout the project. I am very satisfied with their work and would definitely recommend them to anyone looking for custom software development services in India.",
    name: "Rajesh Bhatwal",
    role: "CEO, Nitiraj Engineers",
  },
  {
    quote:
      "MRSoftwares is the best custom software development company, hands down. I have had the pleasure of working with them on multiple projects, and each time they have delivered exceptional results. Their team is highly skilled, and they use the latest technology and best practices to develop robust and scalable software solutions. I appreciate their transparency and commitment to delivering projects on time and within budget. I highly recommend MRSoftwares for anyone looking for reliable and cost-effective software development services.",
    name: "V. Ganesan",
    role: "Founder, Takshshela Junior College",
  },
];

export const industries: {
  title: string;
  icon: LucideIcon;
  body: string;
  examples: { label: string; to: string }[];
}[] = [
  {
    title: "Education",
    icon: GraduationCap,
    body: "Websites, school management software and branded school apps for pre-schools, schools, colleges and institutes.",
    examples: [
      { label: "Treehouse", to: "/treehouse-education-accessories" },
      { label: "eSchool", to: "/products/eschool" },
      { label: "Alpine Institute of Technology", to: "/projects/ait" },
      { label: "UIPS", to: "/projects/uips" },
    ],
  },
  {
    title: "Legal",
    icon: Scale,
    body: "Strong presence in the law vertical – SCS puts High Court causelist information and case management on your mobile.",
    examples: [{ label: "SCS – Court Causelist App", to: "/products/scs" }],
  },
  {
    title: "Government",
    icon: Landmark,
    body: "A strong presence in government verticals, plus civic-tech initiatives that empower citizens, such as our Toll Sudhar application.",
    examples: [{ label: "Toll Sudhar – Social Initiative", to: "/toll-sudhar" }],
  },
  {
    title: "Business & Enterprises",
    icon: Building2,
    body: "ERP, CRM, e-commerce, biometric staff management and managed development for manufacturers, IT firms and enterprises.",
    examples: [
      { label: "Nitiraj Engineers", to: "/nitiraj-engineers" },
      { label: "Fluid.live", to: "/fluidonomics" },
      { label: "HR & Staff Management", to: "/staff-attendance-and-hr-management" },
    ],
  },
];

export const milestones = [
  { value: 2008, label: "Founded in", prefix: "", suffix: "", plain: true },
  { value: 200, label: "websites worked on – actively managed by us or hosted on our server", prefix: "", suffix: "+" },
  { value: 100, label: "actively managed websites", prefix: "", suffix: "+" },
  { value: 150, label: "apps made live on the Play Store", prefix: "", suffix: "+" },
  { value: 10000, label: "installs on the SCS app", prefix: "", suffix: "+" },
];

export const whyGoOnline = [
  "80% of mobile phone users search for a business online before any purchases.",
  "15% would like to use apps but are not confident of the security.",
  "Top players of any industry have a web presence – banks, utilities (electricity, water, internet), shopping websites, online streaming services.",
  "94% of respondents say that they prefer online businesses as it is easier to get support and check for new updates.",
];

export const aboutFaq = [
  {
    q: "What do we do?",
    a: "Our services involve customer web development and developing custom web-based CRM/ERP interfaces.",
  },
  {
    q: "Where do you want to be?",
    a: "The web apps are hosted online. If the requirement says so, we can take them live on iOS and Android markets as well.",
  },
  {
    q: "What do we charge?",
    a: "Every business is unique – we have a package that suits you. We have plans that fit your needs or luxury.",
  },
  {
    q: "Will you customise?",
    a: "We understand your needs, and your websites should complement your business needs, given that custom development is charged.",
  },
];
