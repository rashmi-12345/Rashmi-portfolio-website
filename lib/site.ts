import {
  BarChart3,
  Bot,
  BrainCircuit,
  CalendarCheck,
  LineChart,
  Mail,
  Megaphone,
  PenTool,
  Search,
  Send,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Users
} from "lucide-react";

export const site = {
  name: "Rashmi Shrestha",
  role: "AI Marketing Expert & Consultant",
  email: "marketingwithrashmi@gmail.com",
  phone: "9823633290",
  location: "Sinamangal, Kathmandu, Nepal",
  url: process.env.SITE_URL ?? "https://marketingwithrashmi.com"
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export const consultationHref = "/contact#consultation-form";

export const expertise = [
  { label: "AI Marketing Strategy", value: "25+", note: "growth roadmaps" },
  { label: "Marketing Automation", value: "40+", note: "workflows planned" },
  { label: "Lead Generation", value: "3x", note: "pipeline focus" },
  { label: "Content Strategy", value: "90+", note: "campaign ideas" }
];

export const services = [
  {
    slug: "ai-marketing-strategy",
    title: "AI Marketing Strategy",
    icon: BrainCircuit,
    description: "A clear AI-backed growth plan aligned with your offer, audience, and revenue goals.",
    benefits: ["Opportunity audit", "Channel strategy", "90-day action plan"],
    problems: ["Unclear positioning", "Slow campaign planning", "Disconnected marketing tools"],
    process: ["Discover goals", "Map customer journeys", "Prioritize AI use cases", "Launch growth experiments"],
    technologies: ["ChatGPT", "HubSpot", "Google Analytics", "Notion AI"]
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    icon: Bot,
    description: "Automated journeys that nurture leads, follow up faster, and reduce repetitive marketing work.",
    benefits: ["Lead nurture flows", "CRM handoff", "Smart segmentation"],
    problems: ["Manual follow-ups", "Lost leads", "Low email consistency"],
    process: ["Audit workflow", "Design triggers", "Build sequences", "Measure conversion"],
    technologies: ["Zapier", "Make", "Mailchimp", "HubSpot"]
  },
  {
    slug: "ai-content-creation",
    title: "AI Content Creation",
    icon: PenTool,
    description: "Human-sounding content systems for blogs, social posts, emails, and landing pages.",
    benefits: ["Content pillars", "Prompt systems", "Editorial calendar"],
    problems: ["Content inconsistency", "Slow production", "Weak messaging"],
    process: ["Define voice", "Create prompts", "Draft assets", "Refine with data"],
    technologies: ["ChatGPT", "Canva", "Grammarly", "Surfer"]
  },
  {
    slug: "seo-content-marketing",
    title: "SEO & Content Marketing",
    icon: Search,
    description: "Search-friendly content that helps ideal customers discover and trust your business.",
    benefits: ["Keyword strategy", "On-page SEO", "Content refreshes"],
    problems: ["Low organic traffic", "Thin website content", "Poor search visibility"],
    process: ["Research topics", "Build content map", "Optimize pages", "Track ranking gains"],
    technologies: ["Google Search Console", "Semrush", "Ahrefs", "Analytics"]
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    icon: Share2,
    description: "Consistent social campaigns that build attention, trust, and qualified demand.",
    benefits: ["Platform strategy", "Content calendar", "Performance reviews"],
    problems: ["Random posting", "Low engagement", "Unclear audience fit"],
    process: ["Choose channels", "Plan themes", "Publish campaigns", "Optimize formats"],
    technologies: ["Meta Business Suite", "LinkedIn", "Canva", "Buffer"]
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    icon: Mail,
    description: "Email campaigns and nurture systems that keep prospects engaged and ready to buy.",
    benefits: ["Welcome series", "Sales sequences", "Newsletter strategy"],
    problems: ["Low repeat engagement", "Cold lists", "No nurture path"],
    process: ["Segment audience", "Write sequences", "Automate sending", "Improve open rates"],
    technologies: ["Mailchimp", "ConvertKit", "Klaviyo", "HubSpot"]
  },
  {
    slug: "paid-advertising",
    title: "Paid Advertising",
    icon: Megaphone,
    description: "Data-led ad campaigns that test messages, capture leads, and improve acquisition costs.",
    benefits: ["Campaign setup", "Landing page feedback", "Optimization plan"],
    problems: ["Wasted ad spend", "Weak targeting", "Low lead quality"],
    process: ["Define offer", "Build audiences", "Launch tests", "Scale winners"],
    technologies: ["Google Ads", "Meta Ads", "LinkedIn Ads", "GA4"]
  },
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    icon: Sparkles,
    description: "Practical AI adoption guidance for teams that want speed without losing brand quality.",
    benefits: ["AI readiness audit", "Team workflows", "Tool selection"],
    problems: ["Too many tools", "No AI policy", "Low team adoption"],
    process: ["Assess needs", "Pick use cases", "Train workflows", "Review outcomes"],
    technologies: ["OpenAI", "Claude", "Perplexity", "Automation tools"]
  },
  {
    slug: "marketing-analytics",
    title: "Marketing Analytics",
    icon: BarChart3,
    description: "Simple dashboards and insights that connect marketing activity to business results.",
    benefits: ["KPI dashboards", "Funnel reporting", "Decision insights"],
    problems: ["Scattered data", "Unclear ROI", "Slow reporting"],
    process: ["Define metrics", "Connect sources", "Build dashboard", "Review insights"],
    technologies: ["GA4", "Looker Studio", "Sheets", "CRM reports"]
  },
  {
    slug: "personal-branding",
    title: "Personal Branding",
    icon: Users,
    description: "Positioning and content systems for founders, consultants, and experts building authority.",
    benefits: ["Brand voice", "LinkedIn strategy", "Thought leadership"],
    problems: ["Unclear expertise", "Low visibility", "Inconsistent content"],
    process: ["Clarify niche", "Shape message", "Plan content", "Build authority"],
    technologies: ["LinkedIn", "Canva", "Notion", "AI writing tools"]
  }
];

export const reasons = [
  { title: "Personalized strategies", icon: Target, text: "Plans shaped around your market, budget, and growth stage." },
  { title: "AI-first approach", icon: Sparkles, text: "Modern tools used thoughtfully, not as a shortcut for strategy." },
  { title: "Data-driven decisions", icon: LineChart, text: "Every campaign has a measurable goal and learning loop." },
  { title: "Transparent communication", icon: Send, text: "Clear priorities, simple reporting, and practical next steps." },
  { title: "Continuous optimization", icon: TrendingUp, text: "Campaigns improve through testing, feedback, and iteration." },
  { title: "Business-focused results", icon: CalendarCheck, text: "Marketing tied to pipeline, conversion, and sustainable growth." }
];

export const testimonials = [
  {
    quote: "Rashmi helped us turn scattered ideas into a practical AI marketing system. The clarity was immediate.",
    name: "Aarav K.",
    role: "Founder, SaaS Startup"
  },
  {
    quote: "Her strategy made our content easier to produce and much more focused on the leads we actually wanted.",
    name: "Nisha R.",
    role: "Director, Education Brand"
  },
  {
    quote: "Professional, warm, and sharp. Rashmi made AI feel useful instead of overwhelming.",
    name: "Prabin S.",
    role: "Small Business Owner"
  }
];

export const posts = [
  {
    slug: "ai-marketing-roadmap-for-small-businesses",
    title: "How to Build an AI Marketing Roadmap for a Small Business",
    category: "AI Strategy",
    date: "2026-06-18",
    readTime: "6 min read",
    excerpt: "A simple framework for choosing the right AI use cases, tools, and campaigns without creating noise.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "automate-lead-follow-up-without-losing-trust",
    title: "Automate Lead Follow-Up Without Losing Trust",
    category: "Automation",
    date: "2026-05-29",
    readTime: "5 min read",
    excerpt: "Helpful automation feels timely, personal, and relevant. Here is how to design it.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
  },
  {
    slug: "content-prompts-that-sound-like-your-brand",
    title: "Content Prompts That Actually Sound Like Your Brand",
    category: "Content",
    date: "2026-05-10",
    readTime: "4 min read",
    excerpt: "Prompt systems that protect your voice while making content production faster.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80"
  }
];
