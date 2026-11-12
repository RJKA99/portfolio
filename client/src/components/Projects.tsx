import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'

const projects = [
  {
    number: '01',
    title: 'Industrial Service Portal',
    subtitle: 'Full-stack · Sole developer · Production',
    year: '2025',
    description:
      "Honk Industries' ERP and field-maintenance app, which I built and run on my own. One small company uses it. TypeScript/Node.js and React on MongoDB Atlas; backend and frontend run as Docker images on AWS App Runner. In 2026 Honk Industries' crew used it at a Stora Enso mill maintenance shutdown. I also built a resource map into it: worksites and their assigned cars and field workers on a map of Finland, with new worksites created by clicking the map.",
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AWS', 'Docker'],
    highlight: 'Security audit: 13 findings fixed, 4 more found by a runtime test, 2 more by a route-walking cross-tenant test I added',
    link: null,
    note: 'Private deployment — built for a single company\'s internal use, happy to walk through it',
    why: "My bachelor's thesis was about this system. Honk Industries was a growing company where the know-how of running maintenance projects sat with a few key people and was poorly documented. I built one place for projects, tasks, photos and comments, so that what field workers know gets written down and shared instead of staying in people's heads. I evaluated it during a month-long maintenance shutdown with 10–15 users, followed by an anonymous user survey.",
  },
  {
    number: '02',
    title: 'Azure Doc Assistant',
    subtitle: 'RAG · Azure · Infrastructure as Code',
    year: '2026',
    description:
      "A document Q&A service built hands-on to prove Azure and Terraform skills: ask a question via curl, or through Claude Desktop as an MCP client, and it gets embedded locally with transformers.js, matched against documents indexed in Azure AI Search, and answered through the Claude API with sources. I built the ingestion pipeline myself, parsing, chunking, embedding, and indexing PDF and Markdown documents. The whole infrastructure (Container Apps, Key Vault, Log Analytics, AI Search, Blob Storage) is provisioned through Terraform, with secrets pulled from Key Vault at runtime. It reuses NextUp's MCP interface, so the same client can query both tasks and documents.",
    tags: ['Azure', 'Terraform', 'RAG', 'Node.js', 'TypeScript', 'MCP', 'Azure AI Search'],
    highlight: 'Full RAG pipeline on Azure, provisioned end to end with Terraform',
    link: null,
    repoUrl: 'https://github.com/RJKA99/azure-doc-assistant',
    why: "Built while writing my bachelor's thesis, when I wanted an efficient way to search across multiple sources instead of digging through documents by hand — and used it as an excuse to properly learn Azure at the same time.",
  },
  {
    number: '03',
    title: 'NextUp',
    subtitle: 'Full-stack · AI agent integration · Live · demo login',
    year: '2026',
    description:
      "A task manager that doesn't just list what's due — it ranks tasks by urgency and relevance and surfaces a single 'do this next' recommendation. AI agents (Claude Desktop, Claude Code, or any MCP client) create, schedule, and update tasks on a user's behalf through an embedded MCP server authenticated with per-user API keys, then get rated on how accurate their time and relevance estimates were.",
    tags: ['React', 'TypeScript', 'Express', 'MongoDB', 'MCP', 'Vercel'],
    highlight: 'AI agents plan your work — and get scored on how well they estimated it',
    link: 'https://nextup.robinkarlsson.fi',
    why: "I kept losing track of what to work on next in my own task list, so I built a tool where AI agents handle the scheduling — and get scored on how good their estimates actually are.",
  },
  {
    number: '04',
    title: 'Pharmacy Finder',
    subtitle: 'Full-stack · Web · Live',
    year: '2026',
    description:
      "Finds the nearest pharmacies to any point in Finland and gives walking directions, backed by a bundled dataset of ~900 pharmacies extracted from Overture Maps. The browser never talks to the routing providers directly — everything is proxied server-side with rate limiting and a strict CSP, and address lookup/directions fall back from OpenRouteService to GraphHopper if the primary provider fails. Architecture and security decisions are written up as ADRs.",
    tags: ['React', 'TypeScript', 'Node.js', 'Overture Maps', 'Vercel'],
    highlight: 'Server-side proxying, provider fallback, and documented ADRs — not just a happy-path demo',
    link: 'https://pharmacy-finder.robinkarlsson.fi',
    repoUrl: 'https://github.com/RJKA99/pharmacy-finder-web',
    why: "Built to clear a CTF-style technical gate in a job application: prove I could ship a real, production-grade app end-to-end, not just talk about it. It happened to overlap with a university course assignment too, so the same work ended up serving two purposes at once.",
  },
  {
    number: '05',
    title: 'Contact-form triage (n8n)',
    subtitle: 'Automation · AI · Freelance test task',
    year: '2026',
    description:
      "An n8n automation for a company's contact form, built as a freelance test task. Claude separated quote requests from customer questions and spam and summarised each message in one sentence, and the business owner got the important ones by email. A separate risk check sent manipulation attempts (prompt injection) to a human with a warning. I tested it with over 400 messages; the testing showed a keyword list was not enough, so I replaced it with the risk check.",
    tags: ['n8n', 'Claude API', 'prompt-injection check'],
    highlight: 'Tested with over 400 messages — a keyword list was not enough, so I replaced it with a risk check',
    link: null,
    note: 'Freelance test task — private, happy to walk through it',
  },
  {
    number: '06',
    title: 'Fitness Tracker',
    subtitle: 'Full-stack · AI features · Live · open registration',
    year: '2026',
    description:
      "A personal workout and food-tracking app built around genuinely useful AI features rather than a chatbot bolted on the side: voice-based food logging, photo-based calorie estimation, native barcode detection for packaged food, and an AI progress analysis that reads your logged history and explains what's actually changing. Streaks and PR callouts give positive reinforcement on data that was already being collected.",
    tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'AI Vision', 'Vercel'],
    highlight: 'AI features that read real usage data — voice logging, photo calorie estimation, barcode scanning',
    link: 'https://fitness-tracker-roan-theta-21.vercel.app',
    why: "I wanted a workout and food-tracking app that actually fit how I train and eat, but nothing on the market felt right — so I built and customized my own instead of compromising. It also puts AI to work on data that's already there: reading my logged history directly instead of me retyping everything into a separate chatbot.",
  },
]

function ProjectCard({ project: p, index, inView }: {
  project: typeof projects[0]
  index: number
  inView: boolean
}) {
  const [hovered, setHovered] = useState(false)
  const [showWhy, setShowWhy] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--bg2)' : 'var(--bg)',
        padding: 'clamp(1.5rem, 3vw, 2.5rem)',
        transition: 'background 0.3s ease',
      }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto',
        gap: '2rem',
        alignItems: 'start',
      }}>
        {/* Left */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text2)', fontFamily: 'monospace', transition: 'color 0.4s ease' }}>{p.number}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text2)', transition: 'color 0.4s ease' }}>{p.year}</span>
          </div>
          <h3 style={{
            fontFamily: 'var(--head-font)',
            fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)',
            fontWeight: 600,
            color: 'var(--text)',
            marginBottom: '0.25rem',
            transition: 'color 0.4s ease',
          }}>
            {p.title}
          </h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--accent)', marginBottom: '1.25rem', fontWeight: 500, transition: 'color 0.4s ease' }}>
            {p.subtitle}
          </p>
          <p style={{ fontSize: '0.9375rem', lineHeight: 1.65, color: 'var(--text2)', maxWidth: '560px', transition: 'color 0.4s ease' }}>
            {p.description}
          </p>
          <div style={{
            marginTop: '1.25rem',
            padding: '0.625rem 1rem',
            background: 'var(--accent-lo)',
            borderLeft: '2px solid var(--accent)',
            borderRadius: '0 4px 4px 0',
            fontSize: '0.8rem',
            fontWeight: 500,
            color: 'var(--text)',
            transition: 'all 0.4s ease',
          }}>
            {p.highlight}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            {p.link ? (
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'var(--accent)',
                  textDecoration: 'none',
                  transition: 'opacity 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                View live ↗
              </a>
            ) : null}

            {p.why ? (
              <button
                onClick={() => setShowWhy(v => !v)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'var(--accent)',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'opacity 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.7')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
              >
                {showWhy ? 'Hide why ↑' : 'Why? ↓'}
              </button>
            ) : null}

            {p.repoUrl ? (
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'var(--text2)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}
              >
                Source ↗
              </a>
            ) : null}

            {!p.link && p.note ? (
              <p style={{
                fontSize: '0.8rem',
                fontStyle: 'italic',
                color: 'var(--text2)',
                transition: 'color 0.4s ease',
              }}>
                {p.note}
              </p>
            ) : null}
          </div>

          <AnimatePresence>
            {showWhy && p.why && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ overflow: 'hidden', maxWidth: '560px' }}
              >
                <div style={{
                  marginTop: '1.25rem',
                  padding: '1.25rem',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  background: 'var(--bg2)',
                  transition: 'background 0.4s ease, border-color 0.4s ease',
                }}>
                  <p style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'var(--text2)',
                    marginBottom: '0.625rem',
                    transition: 'color 0.4s ease',
                  }}>
                    Why I built this
                  </p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text)', lineHeight: 1.6, transition: 'color 0.4s ease' }}>
                    {p.why}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right — tags */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
          {p.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '0.25rem 0.75rem',
                border: '1px solid var(--border)',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'var(--text2)',
                whiteSpace: 'nowrap',
                transition: 'all 0.4s ease',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="work"
      ref={ref}
      style={{
        padding: 'clamp(4rem, 8vw, 8rem) clamp(1.5rem, 4vw, 4rem)',
        borderBottom: '1px solid var(--border)',
        transition: 'border-color 0.4s ease',
      }}
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        style={{ fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem', transition: 'color 0.4s ease' }}
      >
        02 / Work
      </motion.p>

      <motion.h2
        className="section-head"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ marginBottom: 'clamp(3rem, 6vw, 5rem)' }}
      >
        Selected work
      </motion.h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--border)', transition: 'background 0.4s ease' }}>
        {projects.map((p, i) => (
          <ProjectCard key={p.number} project={p} index={i} inView={inView} />
        ))}
      </div>
    </section>
  )
}
