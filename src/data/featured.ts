/**
 * Hand-written home page content: the featured program slides, the ongoing
 * cohorts in the Calendar section, and news posts that live in the code
 * instead of Supabase. Static news posts are merged with the Supabase posts on
 * the home page and are served by /news/[slug] like any other article.
 */

export type Cohort = {
  title: string;
  tagline: string;
  description: string;
  image: { src: string; srcset?: string; width: number; height: number; bg: string; alt: string };
  registerUrl: string;
};

export const cohorts: Cohort[] = [
  {
    title: "AI In Education",
    tagline: "Shaping the future of education through responsible AI innovation",
    description:
      "For educators, administrators and students in high schools, community and technical colleges, and universities: personalized learning, equity and access, responsible AI governance, academic integrity and career preparation.",
    image: {
      src: "/images/home/ai-in-education-1536.webp",
      srcset: "/images/home/ai-in-education-768.webp 768w, /images/home/ai-in-education-1536.webp 1536w",
      width: 1536,
      height: 1024,
      bg: "#00061a",
      alt: "Shaping The Future Of Education Through Responsible AI Innovation, by Smith Gruppe UpSkill"
    },
    registerUrl: "https://15wde.share.hsforms.com/2Z9H2iEu7Tji-X4yYCYbPFw"
  },
  {
    title: "AI For SMBs 4 Week Master Class",
    tagline: "Are you ready to compete in the age of AI?",
    description:
      "A four week master class for small and medium sized businesses: practical intelligence, better decisions and a competitive advantage.",
    image: {
      src: "/images/home/ai-for-smbs-1536.webp",
      srcset: "/images/home/ai-for-smbs-768.webp 768w, /images/home/ai-for-smbs-1536.webp 1536w",
      width: 1536,
      height: 1024,
      bg: "#37000b",
      alt: "Are You Ready To Compete In The Age Of AI? AI for SMBs, by Smith Gruppe"
    },
    registerUrl: "https://15wde.share.hsforms.com/2wuxXP42xRfSqcMd3-TGdCA"
  },
  {
    title: "Business Financial Intelligence",
    tagline: "Develop CFO skills without being a CPA",
    description:
      "A virtual workshop with Antoine Smith, Chairman & CEO: balance sheet basics, quick and liquidity ratios, the 5 C's of credit, access to capital and the cash conversion cycle.",
    image: {
      src: "/images/home/business-financial-intelligence-720.webp",
      width: 720,
      height: 1280,
      bg: "#7030a0",
      alt: "Business Financial Intelligence Virtual Workshop with Antoine Smith, Chairman & CEO"
    },
    registerUrl: "https://15wde.share.hsforms.com/2VId7b9mDTDGb12fL87ZVcg"
  }
];

/** Slides of the rotating showcase below the home hero. */
export const heroSlides = cohorts.filter((c) => c.image.width > c.image.height);

export type StaticArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  published_at: string;
  content: string;
  image?: { src: string; width: number; height: number; alt: string; fit?: "cover" | "contain"; bg?: string; label?: string };
};

export const staticNews: StaticArticle[] = [
  {
    id: "static-gravity-fuel-mentor",
    slug: "antoine-smith-joins-gravity-fuel-program-as-mentor",
    title: "Antoine Smith Joins Gravity Center Foundation's Gravity FUEL Program As A Mentor",
    excerpt:
      "E3 CoE Chairman & CEO Antoine Smith has joined the Gravity Center Foundation's Gravity FUEL Program as a Mentor, pouring into the next generation of community-rooted entrepreneurs.",
    category: "Announcement",
    author: "E3 CoE",
    published_at: "2026-12-06T12:00:00Z",
    image: {
      src: "/images/home/gravity-fuel-mentor-960.webp",
      width: 960,
      height: 1280,
      alt: "Antoine Smith with Pam Alexander, Gravity FUEL Program Coordinator",
      fit: "cover"
    },
    content: `It is with great joy and gratitude that we announce that Antoine Smith, Chairman & CEO of the E³ CoE, has joined the **Gravity Center Foundation's Gravity FUEL Program** as a **Mentor**.

The Gravity FUEL Program walks alongside entrepreneurs as they build, grow and sustain their businesses. As a Mentor, Mr. Smith will share the lessons of a career spent at the intersection of Education, Entrepreneurship and Economic Development, helping founders strengthen their financial intelligence, access capital and build ventures that last.

This work is at the heart of our Mission: to eradicate progressive poverty in marginalized, underserved and underrepresented communities by empowering people with mindsets of "Excellence." We are honored to stand with the Gravity Center Foundation in building our futures together.

*Pictured: Antoine Smith with Pam Alexander, Gravity FUEL Program Coordinator.*`
  },
  {
    id: "static-mizar-partner",
    slug: "mizar-solutions-joins-as-strategic-resource-partner",
    title: "E3 CoE Adds Mizar Solutions As A Strategic Resource Partner For Procurement",
    excerpt:
      "The E3 CoE has added Mizar Solutions as a Strategic Resource Partner for all things procurement, opening the door to public and private contracting opportunities for the businesses we serve.",
    category: "Partnership",
    author: "E3 CoE",
    published_at: "2026-12-05T12:00:00Z",
    image: {
      src: "/images/partners/mizar-mark.png",
      width: 200,
      height: 200,
      alt: "Mizar Solutions logo",
      fit: "contain",
      bg: "#eef4fb",
      label: "Mizar Solutions"
    },
    content: `The E³ CoE is pleased to announce that **[Mizar Solutions](https://mizar.solutions/)** has joined us as a **Strategic Resource Partner for all things procurement**.

Procurement is one of the most powerful and most overlooked engines of economic development. Too many small, minority-owned and community-rooted businesses are ready to deliver, yet never see the opportunities, or the path to win them. Through this partnership, Mizar Solutions will help the businesses in our Centers Of Excellence find, understand and compete for public and private contracting opportunities.

Together we are turning access into opportunity, and opportunity into sustainable prosperity for the communities we serve.`
  }
];
