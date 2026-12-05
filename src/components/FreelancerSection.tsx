import BookCallButton from "@/components/BookCallButton";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Zap,
  Globe,
  MessageSquare,
  Award,
  Layout,
  Cloud,
  Check,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useRegion } from "@/hooks/useRegion";
import {
  REGIONS,
  formatPrice,
  getRegion,
  type RegionCode,
  type ServiceKey,
} from "@/lib/pricing";

const services = [
  {
    icon: Globe,
    title: "Full Stack Web Development",
    description:
      "End-to-end web applications built with React, Node.js, and modern databases — from schema to deployment.",
    features: [
      "React + Node.js architecture",
      "Database design & REST/GraphQL APIs",
      "Auth, payments & third-party integrations",
    ],
    tags: ["React", "Node.js", "PostgreSQL", "TypeScript"],
    key: "fullstack" as ServiceKey,
  },
  {
    icon: Zap,
    title: "API Development & Integration",
    description:
      "Robust REST & GraphQL APIs, third-party integrations, and clean microservices that scale.",
    features: [
      "REST, SOAP & GraphQL endpoints",
      "Secure JWT + role-based access",
      "Stripe, payment & webhook integrations",
    ],
    tags: ["REST", "GraphQL", "Microservices", "JWT"],
    key: "api" as ServiceKey,
    hireSlug: "nodejs-developer",
  },
  {
    icon: Layout,
    title: "Frontend & UI Engineering",
    description:
      "Pixel-perfect, responsive, and accessible interfaces with smooth animations and fast load times.",
    features: [
      "Responsive, mobile-first layouts",
      "Reusable, typed component libraries",
      "40% faster loads via code splitting",
    ],
    tags: ["React", "Tailwind", "Framer Motion", "UI/UX"],
    key: "frontend" as ServiceKey,
    hireSlug: "react-developer",
  },
  {
    icon: Cloud,
    title: "Cloud, DevOps & CI/CD",
    description:
      "Dockerized deployments and automated pipelines on AWS that ship features faster and more reliably.",
    features: [
      "Docker + GitHub Actions pipelines",
      "AWS deployment & configuration",
      "50% faster, repeatable releases",
    ],
    tags: ["AWS", "Docker", "GitHub Actions", "CI/CD"],
    key: "devops" as ServiceKey,
  },
  {
    icon: MessageSquare,
    title: "Technical Consultation",
    description:
      "Architecture reviews, code audits, and hands-on technical guidance to keep your project healthy.",
    features: [
      "Architecture & scalability review",
      "Code audit & performance profiling",
      "Best-practice & tech-stack guidance",
    ],
    tags: ["Architecture", "Code Review", "Performance"],
    key: "consultation" as ServiceKey,
  },
  {
    icon: Award,
    title: "MVP Development",
    description:
      "Rapid prototyping to launch your idea fast — a production-ready MVP without cutting corners on quality.",
    features: [
      "Idea to launch in weeks",
      "Scalable, production-ready foundation",
      "Clean handoff & documentation",
    ],
    tags: ["MVP", "Startup", "Rapid Dev", "Scalable"],
    key: "mvp" as ServiceKey,
    hireSlug: "mvp-development",
  },
];

const FreelancerSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 250px 0px" });
  const { region, setRegion, auto } = useRegion();
  const current = getRegion(region);

  return (
    <section
      id="freelance"
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="gradient-text">Freelance Services</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-6">
            Remote freelance developer for clients in India, the UK, the US,
            Europe and worldwide. Transparent local pricing, overlap with your
            time zone, and clean handoffs — let's build something amazing
            together!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6 rounded-full" />

          {/* Region / currency switcher */}
          <div className="flex flex-col items-center gap-3 mb-10">
            <label
              htmlFor="pricing-region"
              className="flex items-center gap-2 text-xs text-muted-foreground"
            >
              <MapPin className="w-3.5 h-3.5 text-primary" />
              {auto
                ? `Showing prices for ${current.label} (detected from your location)`
                : `Showing prices in ${current.currency}`}
            </label>
            <div className="flex flex-wrap justify-center gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r.code}
                  type="button"
                  onClick={() => setRegion(r.code as RegionCode)}
                  aria-pressed={region === r.code}
                  className={`px-3 py-1.5 text-xs font-mono rounded-full border transition-all duration-200 ${
                    region === r.code
                      ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/30"
                      : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                  }`}
                >
                  <span className="mr-1">{r.flag}</span>
                  {r.currency}
                </button>
              ))}
            </div>
            <select
              id="pricing-region"
              value={region}
              onChange={(e) => setRegion(e.target.value as RegionCode)}
              className="sr-only"
              aria-label="Select your region for pricing"
            >
              {REGIONS.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.label} ({r.currency})
                </option>
              ))}
            </select>
          </div>

          {/* Services Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 + index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/15 transition-all duration-300 flex flex-col"
              >
                {/* Image banner */}
                <div className="relative h-40 overflow-hidden">
                  {/* Generated banner rather than a stock photo: on-brand,
                      no external request, and nothing pretending to be a
                      product shot. */}
                  <div
                    aria-hidden="true"
                    className="w-full h-full bg-gradient-to-br from-primary/25 via-card to-accent/20 transition-transform duration-500 group-hover:scale-110"
                  >
                    <div
                      className="w-full h-full opacity-[0.16]"
                      style={{
                        backgroundImage:
                          "linear-gradient(hsl(var(--primary) / 0.6) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.6) 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                      }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  {/* Icon badge */}
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    className="absolute bottom-3 left-4 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30 ring-2 ring-background"
                  >
                    <service.icon className="w-6 h-6 text-primary-foreground" />
                  </motion.div>
                  {/* Price badge */}
                  <motion.span
                    key={region}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="absolute top-3 right-3 px-3 py-1 text-xs font-mono font-semibold text-primary bg-background/80 backdrop-blur-sm border border-primary/30 rounded-full"
                  >
                    {formatPrice(service.key, region)}
                  </motion.span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 min-h-[3.5rem] flex items-start group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed min-h-[5rem]">
                    {service.description}
                  </p>

                  {/* Feature list */}
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-foreground/85"
                      >
                        <Check className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Dedicated landing page, where one exists */}
                  {"hireSlug" in service && service.hireSlug && (
                    <Link
                      to={`/hire/${service.hireSlug}`}
                      className="inline-flex items-center gap-1.5 mb-3 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                    >
                      Details &amp; pricing <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-medium text-muted-foreground bg-secondary/60 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <BookCallButton />
            <a
              href="#contact"
              data-magnetic
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-full hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <MessageSquare className="w-5 h-5" />
              Let's Work Together
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FreelancerSection;
