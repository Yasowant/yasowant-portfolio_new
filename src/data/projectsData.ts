/**
 * Single source of truth for projects.
 *
 * Consumed by:
 *   - ProjectsSection  (homepage grid)
 *   - ProjectsIndex    (/projects)
 *   - ProjectDetail    (/projects/:slug)
 *   - scripts/prerender.mjs (routes, JSON-LD, sitemap, llms.txt)
 *
 * `answer` is a deliberately self-contained 40-60 word paragraph that names the
 * entity in full and uses no pronouns or back-references. Answer engines lift
 * this kind of passage cleanly; prose that says "it" or "as described above"
 * gets skipped.
 */

export interface ProjectFaq {
  question: string;
  answer: string;
}

/**
 * Optional long-form case study. Fill these in with real details — each block
 * only renders on the project page once it has content.
 */
export interface CaseStudy {
  /** Your role, e.g. "Solo — design, build and deployment". */
  role?: string;
  /** The problem in 1–3 sentences: who had it and why it mattered. */
  challenge?: string;
  /** Key technical decisions and trade-offs. */
  decisions?: { title: string; detail: string }[];
  /** Measured outcomes (users, speed-ups, uptime…). Only real numbers. */
  results?: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** Short label used in breadcrumbs, cards and <title>. */
  shortName: string;
  tagline: string;
  /** Liftable answer block. Rendered directly under the H1. */
  answer: string;
  description: string;
  features: string[];
  tech: string[];
  github: string;
  demo: string;
  /** Human-readable host shown instead of the raw URL. */
  demoLabel: string;
  /**
   * Path to a real screenshot in public/projects/, or null.
   * null renders the generated card in ProjectThumb — never a stock photo.
   */
  image: string | null;
  status: "Live in production" | "Live demo";
  category: string;
  featured: boolean;
  faqs: ProjectFaq[];
  caseStudy?: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: "esscentra-prep",
    title: "Esscentra Prep – AI Interview & Exam Prep Planner",
    shortName: "Esscentra Prep",
    tagline: "AI study planner that schedules itself around your real day",
    answer:
      "Esscentra Prep is an AI-powered interview and exam preparation planner built by Yasowant Nayak. Esscentra Prep turns a resume or an exam goal into a personalised day-by-day study plan scheduled around the user's real routine, with tasks, streaks, progress analytics and email reminders. Esscentra Prep runs in production at prep.esscentra.in on React, Node.js, Express and MongoDB.",
    description:
      "A full-stack, AI-powered study planner that turns a resume or exam goal into a personalized, day-by-day plan scheduled around your real routine — tasks, streaks, analytics, reminders, and subscriptions included. Designed, built, and deployed end-to-end. Live in production at prep.esscentra.in.",
    features: [
      "AI plan from a resume (PDF/image) or exam goal",
      "Tasks auto-scheduled into your real day & time slots",
      "Multiple roadmaps + auto catch-up for overdue tasks",
      "Streaks, activity heatmap & progress analytics",
      "In-app, desktop & nightly email reminders",
      "JWT auth, 7-day trial & tiered subscriptions",
    ],
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT", "OpenAI"],
    github: "https://github.com/Yasowant",
    demo: "https://prep.esscentra.in/",
    demoLabel: "prep.esscentra.in",
    image: "/projects/esscentra-prep.png",
    status: "Live in production",
    caseStudy: {
      role: "Solo — designed, built and deployed end-to-end",
      // TODO(Yasowant): add `challenge`, `decisions` and real `results` here.
    },
    category: "AI / SaaS",
    featured: true,
    faqs: [
      {
        question: "What is Esscentra Prep?",
        answer:
          "Esscentra Prep is an AI-powered interview and exam preparation planner that converts a resume or exam goal into a personalised day-by-day study plan, scheduled into the user's real available time slots, with streaks, an activity heatmap and progress analytics.",
      },
      {
        question: "What technology stack is Esscentra Prep built on?",
        answer:
          "Esscentra Prep is built with React and Vite on the frontend, Node.js and Express on the backend, MongoDB for data, JWT for authentication, and the OpenAI API for plan generation.",
      },
      {
        question: "Who built Esscentra Prep?",
        answer:
          "Esscentra Prep was designed, built and deployed end-to-end by Yasowant Nayak, a Full Stack Software Engineer based in Bangalore, India. It is live in production at prep.esscentra.in.",
      },
    ],
  },
  {
    slug: "survesy",
    title: "Survesy – Multi-Tenant Survey SaaS",
    shortName: "Survesy",
    tagline: "Build a survey in minutes, watch responses become live charts",
    answer:
      "Survesy is a multi-tenant survey SaaS platform built by Yasowant Nayak. Survesy provides a drag-and-drop form builder, a visual conditional-logic rules engine, ten or more question types, real-time response analytics, role-based access with full audit logs, and tiered subscriptions. Survesy is built with React, TypeScript, TanStack Router, React Query, Node.js, MongoDB and Recharts.",
    description:
      "A production-ready, all-in-one survey platform: build beautiful forms in minutes, share with a link, and watch responses turn into live charts — no spreadsheets, no setup.",
    features: [
      "Drag-and-drop builder with multi-section surveys",
      "Conditional logic via a visual rules engine",
      "Real-time analytics: trends & completion rates",
      "10+ question types with CSV / JSON export",
      "Role-based access & full audit logs",
      "Tiered subscriptions (Free → Premium)",
    ],
    tech: [
      "React",
      "TypeScript",
      "TanStack Router",
      "React Query",
      "Node.js",
      "MongoDB",
      "Recharts",
    ],
    github: "https://github.com/Yasowant",
    demo: "https://frontend-survey-saas-platform.vercel.app/",
    demoLabel: "frontend-survey-saas-platform.vercel.app",
    // Screenshot needed: save the survey builder or the live analytics view as
    // public/projects/survesy.png, then set image: "/projects/survesy.png".
    image: null,
    status: "Live demo",
    category: "SaaS",
    featured: true,
    faqs: [
      {
        question: "What is Survesy?",
        answer:
          "Survesy is a multi-tenant survey SaaS platform with a drag-and-drop builder, multi-section surveys, a visual conditional-logic rules engine, more than ten question types, CSV and JSON export, and real-time response analytics.",
      },
      {
        question: "What technology stack is Survesy built on?",
        answer:
          "Survesy is built with React, TypeScript, TanStack Router and React Query on the frontend, Node.js and MongoDB on the backend, and Recharts for its real-time analytics dashboards.",
      },
      {
        question: "Who built Survesy?",
        answer:
          "Survesy was built by Yasowant Nayak, a Full Stack Software Engineer based in Bangalore, India, who works remotely with clients in India, the UK, the US and Europe.",
      },
    ],
  },
];

export const getProjectBySlug = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);
