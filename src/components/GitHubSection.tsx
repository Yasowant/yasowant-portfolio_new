import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Github,
  BookMarked,
  ExternalLink,
} from "lucide-react";

const GITHUB_USERNAME = "Yasowant";

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

/**
 * Hand-picked repos shown on the home page, in this order. The live GitHub
 * description wins when one is set; otherwise the fallback below is shown,
 * so a card never reads "No description provided."
 */
const FEATURED_REPOS: { name: string; description: string }[] = [
  {
    name: "backend-toolkit",
    description:
      "Typed, modular reliability utilities for Node.js & Express — errors, retries, RBAC, pagination, graceful shutdown.",
  },
  {
    name: "backend-survey-saas-platform",
    description:
      "Survesy backend — multi-tenant survey API with auth, RBAC, conditional logic, analytics and subscriptions.",
  },
  {
    name: "frontend-survey-saas-platform",
    description:
      "Survesy frontend — drag-and-drop survey builder and live analytics in React, TypeScript and TanStack Router.",
  },
  {
    name: "hisaab-be",
    description:
      "Hisaab expense-splitter API — TypeScript, Express and PostgreSQL with Prisma.",
  },
  {
    name: "hisaab-fe",
    description:
      "Hisaab expense-splitter web app — split bills, track balances and settle up with friends.",
  },
  {
    name: "node-auth-job-be",
    description:
      "Production-style Node.js auth service — JWT access/refresh tokens, roles and protected routes.",
  },
];

const langColor: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Java: "#b07219",
  Shell: "#89e051",
  Vue: "#41b883",
};

const GitHubSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px 250px 0px" });

  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const rRes = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`
        );
        if (!rRes.ok) throw new Error("GitHub API error");
        const rData: GitHubRepo[] = await rRes.json();
        if (!active) return;

        const byName = new Map(rData.map((r) => [r.name, r]));
        const top = FEATURED_REPOS.flatMap(({ name, description }) => {
          const r = byName.get(name);
          return r ? [{ ...r, description: r.description || description }] : [];
        });

        setRepos(top);
      } catch {
        if (active) setErrored(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="github"
      className="section-padding relative overflow-hidden"
    >
      {/* ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 flex items-center justify-center gap-3">
            <Github className="w-8 h-8 text-primary" />
            <span className="gradient-text">Selected Repositories</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-8">
            A few repositories worth a look — backend services, full-stack
            products and the tooling behind them.
          </p>

          {/* Top repositories */}
          {!errored && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
              {(loading ? Array.from({ length: FEATURED_REPOS.length }) : repos).map(
                (repo, index) => {
                  const r = repo as GitHubRepo | undefined;
                  return (
                    <motion.a
                      key={r?.id ?? index}
                      href={r?.html_url ?? `https://github.com/${GITHUB_USERNAME}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 24 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.08 }}
                      whileHover={{ y: -6 }}
                      className="glass-card rounded-2xl p-5 block group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <BookMarked className="w-4 h-4 text-primary shrink-0" />
                          <span className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                            {r ? r.name : "loading…"}
                          </span>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4 min-h-[2.5rem]">
                        {r?.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        {r?.language && (
                          <span className="flex items-center gap-1.5">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{
                                backgroundColor:
                                  langColor[r.language] || "#8b8b8b",
                              }}
                            />
                            {r.language}
                          </span>
                        )}
                      </div>
                    </motion.a>
                  );
                }
              )}
            </div>
          )}

          {errored && (
            <p className="text-center text-muted-foreground">
              Couldn’t load live GitHub data right now — visit the profile
              directly below.
            </p>
          )}

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mt-12"
          >
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:opacity-90 transition-all glow-sm hover:glow"
            >
              <Github className="w-5 h-5" />
              View Full GitHub Profile
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHubSection;
