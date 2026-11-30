/**
 * Centers Of Excellence (CoEs) shown under the menu's "Centers Of Excellence (CoEs)".
 * Each one gets a page at /centers-of-excellence/<slug>, built by
 * src/pages/centers-of-excellence/[slug].astro from the data below.
 * Content from Antoine Smith (Nov 30, 2026). The footer block he sent with each
 * page (tagline, copyright, address, phone) is left out: the site footer covers it.
 *
 * A page with no `sections` shows a "coming soon" notice instead.
 * `image` is optional: a path in public/images/, landscape about 1600x1000.
 */

/** A list item: plain text, or a bold label followed by its text. */
export type CoEItem = string | { label: string; text: string };

export type CoESection = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  paragraphs?: string[];
  lead?: string;
  items?: CoEItem[];
  /** How `items` are drawn: a bulleted list, a numbered list, or a grid of cards. */
  style?: "list" | "numbered" | "cards";
  after?: string[];
};

export type CoE = {
  slug: string;
  name: string;
  line: string;
  eyebrow?: string;
  headline?: string;
  subhead?: string;
  intro?: string[];
  quote?: { text: string; by: string };
  sections?: CoESection[];
  cta?: {
    title: string;
    paragraphs?: string[];
    question?: string;
    closing?: string[];
    button: string;
  };
  image?: string;
};

export const coes: CoE[] = [
  {
    slug: "education",
    name: "Education",
    line: "Enabling Through Education",
    eyebrow: "Community Impact",
    headline: "When Education And Infrastructure Unite—Communities Thrive",
    quote: {
      text: "We used to see our schools as the finish line. With the E3 CoE they are now the launchpad.",
      by: "Community Leader, Forsyth County, North Carolina"
    },
    sections: [
      {
        eyebrow: "A New Definition Of Education",
        title: "Education That Starts With Outcomes—And Ends With Equity",
        paragraphs: [
          "At the E3 CoE (Center Of Excellence), we believe education is not just a classroom activity—it’s a strategic lever for transformation. Our reconceptualized model sees schools not as isolated institutions, but as incubators of talent, gateways to industry, and engines of local economic growth.",
          "We begin by aligning curricula with the evolving needs of today’s industries—from cloud computing and infrastructure, cybersecurity, AI literacy, and advanced manufacturing. But we don’t stop there. We ensure that every young learner in a marginalized or underserved community sees themselves in the future.",
          "This isn’t about preparing students for jobs of the past. It’s about UpSkilling for the economy of tomorrow, and anchoring that power in the communities they already call home."
        ]
      },
      {
        eyebrow: "Bridging School To Work",
        title: "From High School Hallways To Industry Hallmarks",
        paragraphs: [
          "Most education systems stop at graduation. Ours begins there.",
          "We offer a clear, community-based bridge between secondary education and sustainable career pathways—one built on real-world exposure, digital fluency, and cross-sector mentorship.",
          "Through on-site labs, virtual AI literacy programs, and certified training inside each IEDC (Infrastructure Edge Data Center), learners aren’t just educated—they’re employable.",
          "The E3 CoE levels the playing field—then elevates it. Our model ensures the power of education no longer depends on your zip code, your skin color, or your last name."
        ]
      },
      {
        eyebrow: "The AI + Micro-Learning Advantage",
        title: "Smart Curriculum. Smart Delivery. Smarter Futures.",
        lead: "Highlights Of Our Proprietary Infrastructure And Platform:",
        items: [
          "Microlearning platforms via Smith Gruppe MyMentor LMS",
          "Mobile-first, on-demand content in digital skill areas",
          "AI-Enhanced assessments that adapt to individual learning curves",
          "Real-Time collaboration with teachers, employers, and mentors"
        ]
      },
      {
        eyebrow: "Stakeholder Benefits",
        title: "Grantmakers. Government. Investors. Community Leaders.",
        items: [
          { label: "Grantmakers", text: "Increases retention, access, and social mobility outcomes." },
          { label: "Government Agencies", text: "Reduce unemployment, boost workforce readiness, and enhance infrastructure ROI." },
          { label: "Investors", text: "Unlock long-term gains via scalable, replicable education-to-employment models (3:1 ROI on local investment within 24 months)." },
          { label: "Communities", text: "Retain talent. Build pride. Grow Generational transfer of wealth." }
        ]
      },
      {
        title: "Why It Works",
        style: "cards",
        items: [
          "High-Impact, Low-Cost Delivery",
          "Tech-Empowered Scalability",
          "Public-Private Partnership Models Available",
          "Culturally Adaptive And Community Led"
        ]
      }
    ],
    cta: {
      title: "Ready To Bring The E3 CoE Model To Your School, City, Or County?",
      button: "Contact Us"
    }
  },
  {
    slug: "economic-development",
    name: "Economic Development",
    line: "Driving Change Through Economic Development",
    headline: "Technology-Empowered Economic Development: Building The Future, Now!",
    intro: [
      "The engine of today’s economic growth isn’t just talent or capital—it’s technology. Communities that understand this truth are the ones that win. Those that ignore it? Fall behind. At the Smith Gruppe E3 CoE (Center Of Excellence), we don’t just talk about the future—we build the infrastructure, frameworks, and ecosystems that make technology the catalyst for regional prosperity.",
      "We are the national model for Technology-Empowered Economic Development—and we are transforming how communities activate their greatest asset: potential."
    ],
    sections: [
      {
        title: "Four Factors That Set Us Apart",
        lead: "Smith Gruppe has spent 30+ years building the architecture of success. Our innovation ecosystem works because it’s based on four core truths:",
        style: "numbered",
        items: [
          { label: "Infrastructure Comes First", text: "Without it, talent leaves and ideas die. Our IEDCs (Infrastructure Edge Data Centers) solve that." },
          { label: "Stakeholder Alignment Isn’t Optional", text: "It’s foundational. We show you how to unify your community." },
          { label: "Education And Adoption Must Co-Exist", text: "Traditional business must evolve. We help them get there." },
          { label: "Entrepreneurship Needs More Than Energy", text: "It needs a strategic framework. We provide it." }
        ]
      },
      {
        title: "The E3 CoE Model: Turning Technology Into A Force Multiplier",
        paragraphs: [
          "At the intersection of Education, Economic Development, and Entrepreneurship, the E3 CoE delivers more than vision—it delivers velocity. Our unique framework empowers communities to attract, develop, and scale technology in ways that drive GDP, job creation, and long-term resilience."
        ],
        items: [
          "We consult, educate, and train communities on how to design and deploy competitive innovation ecosystems.",
          "We equip leaders with legal, financial, and operational blueprints to commercialize tech-based solutions—securely, scalably, and sustainably.",
          "We deliver infrastructure—via our proprietary IEDCs (Infrastructure Edge Data Centers)—that fuels the next generation of cloud, AI, IoT, and STEM-powered growth."
        ]
      },
      {
        title: "From Vision To Execution: What We Help You Do",
        items: [
          "Establish a tech-forward innovation ecosystem in your region.",
          "Assess and meet the needs of technology firms and emerging talent.",
          "UpSkill and grow your pipeline through UpSkill.SmithGruppe.com",
          "Foster early adoption of advanced tech in legacy businesses and industries.",
          "Provide infrastructure and private cloud solutions that enable scale and efficiency.",
          "Guide the integration of education, government, and private sector into one unified technology corridor."
        ],
        after: ["We give you not just strategy—but systems, speed, and sustainable outcomes."]
      },
      {
        title: "Innovation That Includes Everyone",
        paragraphs: [
          "High-growth technology isn’t just for tech hubs—it’s for marginalized, underserved, and underrepresented communities hungry for transformation. We build the legal, technical, and workforce frameworks that bring innovation to places too often overlooked.",
          "We believe that excellence doesn’t live in zip codes. It lives in people—and it rises where it’s resourced."
        ]
      }
    ],
    cta: {
      title: "Your Call To Action Starts Now!",
      paragraphs: [
        "If you’re a mayor, city manager, economic development executive, chamber, university, or impact investor—ask yourself:"
      ],
      question: "How are we building the infrastructure, tools, and partnerships needed to support technology innovation?",
      closing: [
        "If you can’t answer with confidence—we’re here to help.",
        "Partner with the E3 CoE. Build your innovation ecosystem. Power your local economy. Train your workforce. Transform your future. Deliver opportunity where it is needed the most.",
        "Let’s make your community the next story of exponential growth!"
      ],
      button: "Contact Us Today"
    }
  },
  {
    slug: "entrepreneurship",
    name: "Entrepreneurship",
    line: "Empowering Through Entrepreneurship",
    headline: "Entrepreneurship At The Core: The Third Pillar Of The E3 CoE",
    subhead: "Because Entrepreneurs Don’t Just Build Businesses—They Build Economies.",
    intro: [
      "In every overlooked town, in every marginalized, underserved, and underrepresented zip code, there’s a bold mind with a world-changing idea—but no roadmap.",
      "The Smith Gruppe’s E3 CoE (Center Of Excellence) exists to rewrite that story.",
      "Entrepreneurship is not just a buzzword. It’s a foundational pillar of the E3 CoE Model—an economic ignition system that fuels community resilience, creates true generational transfers of wealth, and scalable innovation. We “Empower” individuals, institutions, and entire regions to take entrepreneurship from theory to traction."
    ],
    sections: [
      {
        title: "A Launchpad For The Doers, Dreamers, And Builders!",
        paragraphs: [
          "We don’t just teach entrepreneurship. We architect the infrastructure, networks, and go-to-market strategies that help ideas survive the leap from whiteboard to reality.",
          "Whether you’re an aspiring founder, a legacy business seeking reinvention, or a municipality ready to fuel small business growth—we guide, train, and activate."
        ]
      },
      {
        title: "What Sets Our Model Apart?",
        style: "cards",
        items: [
          { label: "Practical, Proven Frameworks", text: "Real-world start-up blueprints (Smith Gruppe Business StartUp Blueprint Preview), founder-tested playbooks, and market-entry roadmaps." },
          { label: "Inspiration Through Real Stories", text: "Mentorship (Smith Gruppe MyMentor Platform), collaboration, and shared ecosystem infrastructure via our IEDCs (Infrastructure Edge Data Centers)." },
          { label: "Access To Capital Intelligence & Investor Matchmaking", text: "From capital readiness to capital access, we close the knowledge gap." },
          { label: "Strategic UpSkilling", text: "Tap into our UpSkill Platform and build pipelines of local entrepreneurial talent." }
        ]
      },
      {
        title: "The Entrepreneurs Edge, Reimagined For Economic Equity",
        paragraphs: [
          "Entrepreneurship doesn’t thrive in isolation. It thrives in ecosystems—and that’s exactly what we build.",
          "With E3 CoE, your community gains more than tools—it gains traction."
        ],
        items: [
          "Launchpads for scalable businesses.",
          "Education integrated with execution.",
          "Support systems embedded with local wisdom and global insight.",
          "Tech-empowered business models designed to scale with the IEDC infrastructure.",
          "Sustainable strategies for market access, licensing, and long-term equity growth."
        ]
      },
      {
        title: "Inclusive By Design. Impact By Default.",
        paragraphs: [
          "Marginalized doesn’t mean incapable. It means under-resourced.",
          "We close the gap—intentionally and unapologetically.",
          "Our entrepreneurship pillar is built to level the playing field. We foster inclusive, diverse, and equitable startup ecosystems where Black, Brown, rural, veteran, and women founders are not just supported—but scaled."
        ]
      },
      {
        title: "It’s Time To Ask: Who Are You Building For?",
        paragraphs: [
          "If you’re a community leader, an economic developer, a university, or a changemaker...",
          "Are you building programming for the sake of programming, or are you building outcomes?",
          "Are you recycling workshops—or architecting pathways to wealth creation?",
          "At the E3 CoE, we believe entrepreneurship is the most powerful social and economic equalizer of our time. And we’re here to turn your spark into scale."
        ]
      }
    ],
    cta: {
      title: "Ready To Build What’s Next?",
      paragraphs: [
        "Let’s co-create the entrepreneurial ecosystem your community deserves.",
        "Whether you’re launching, expanding or rebuilding—we’ll help you do it with precision, power, and purpose."
      ],
      closing: [
        "Partner with Smith Gruppe. Power the Entrepreneurial Pillar.",
        "Because the next great economy starts with the next great idea—and we help bring it to life."
      ],
      button: "Contact Us"
    }
  }
];
