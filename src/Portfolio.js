import React, { useState, useEffect, useRef } from 'react';
import {
  FiGithub, FiLinkedin, FiMail, FiExternalLink,
  FiMenu, FiX, FiDownload, FiArrowUp,
  FiAward, FiCode, FiDatabase, FiCpu
} from 'react-icons/fi';
import { SiHuggingface } from 'react-icons/si';

/* ══════════════════════════════════════════
   ALL YOUR REAL DATA — edit freely
══════════════════════════════════════════ */
const ME = {
  name:      'Vaishnavi Jallewar',
  tagline:   'AI & Data Science Graduate · Data Analyst',
  summary:   'From Artificial Intelligence & Data Science Background · Turning complex datasets into clear, actionable stories through Python, SQL, Power BI & Machine Learning.',
  location:  'Nashik, Maharashtra',
  email:     'jallewarvaishnavi517@gmail.com',
  linkedin:  'https://www.linkedin.com/in/vaishnavi-jallewar04',
  github:    'https://github.com/vjallewar5858',
  huggingface: 'https://huggingface.co/Vaishnavi0404',
  cv:        '/Vaishnavi_J_CV.pdf',
};

const STATS = [
  { n: 6,   s: '+',    l: 'Projects Built'      },
  { n: 2,   s: ' yrs', l: 'Tech Experience'     },
  { n: 4,   s: '',     l: 'Certifications'       },
  { n: 8,   s: '.99',  l: 'CGPA / 10'           },
];

const CORE_SKILLS   = ['Python','SQL','Power BI','Pandas','NumPy','Scikit-learn','Matplotlib','Seaborn','EDA'];
const OTHER_SKILLS  = ['Machine Learning','NLP','TensorFlow','Excel','Google Sheets','Tableau','BeautifulSoup','Selenium','Azure','Docker','Salesforce','AgentForce','Statistics','Data Wrangling'];

const PROJECTS = [
  {
    id: 1,
    title: 'Financial Operations & Campaign Performance Analysis',
    tag:   'EDA · Power BI',
    emoji: '💰',
    color: ['#E8D5FF','#FFD6E8'],
    desc:  'Full-stack analysis of 41,188 bank customer records to uncover campaign ROI leakage. Identified ₹1.3L wasted on 869 over-contacted customers via Z-score anomaly detection. Built a 15-measure Power BI dashboard revealing the 65+ age group converts at 47.2% vs 11.27% overall.',
    impact: ['₹1.3L wasted spend identified', '47.2% conversion in 65+ age group', '9 analytical charts generated'],
    tech:   ['Python','SQL','Pandas','Seaborn','Power BI','Excel','SQLite','SciPy'],
    github: 'https://github.com/vjallewar5858',
    live:   null,
    hasDashboard: true,
  },
  {
    id: 2,
    title: 'Nassau Candy — Factory Reallocation & Shipping Optimization',
    tag:   'ML · Streamlit',
    emoji: '🏭',
    color: ['#D6F5F0','#D6E8FF'],
    desc:  'ML-powered decision system for a candy distributor predicting shipping lead times (R²=0.887). Built 5-tab Streamlit dashboard with What-If factory simulator, route clustering via KMeans, and ranked reassignment recommendations with confidence scores.',
    impact: ['88.7% prediction accuracy (R²)', '4 factory clusters identified', 'What-If simulator for instant decisions'],
    tech:   ['Python','Scikit-learn','KMeans','Streamlit','Plotly','Pandas','Jupyter'],
    github: 'https://github.com/vjallewar5858',
    live:   null,
    hasDashboard: true,
  },
  {
    id: 3,
    title: 'Hospital Readmission Risk Analysis',
    tag:   'EDA · Power BI',
    emoji: '🏥',
    color: ['#FFE8D6','#FFD6E8'],
    desc:  'End-to-end EDA on 101,766 diabetic patient records from 130 US hospitals. Engineered 8 derived variables including high-utiliser flag, uncovering prior inpatient visits as the strongest readmission predictor. Patients with 3+ prior visits showed 2× the average readmission rate.',
    impact: ['101,766 records analysed', '8 features engineered', 'Prior visits = strongest predictor (2× risk)'],
    tech:   ['Python','Pandas','Matplotlib','Seaborn','Power BI','Feature Engineering','Jupyter'],
    github: 'https://github.com/vjallewar5858',
    live:   null,
    hasDashboard: true,
  },
  {
    id: 4,
    title: 'K-Pop Comeback Momentum & Fandom Intensity Analysis',
    tag:   'EDA · Streamlit',
    emoji: '🎵',
    color: ['#F5E8FF','#FFE8F5'],
    desc:  'Momentum intelligence study on South Korea\'s Spotify Top 40 (27,784 rows, 2023–2024) commissioned by Atlantic Recording Corporation. Built custom Fandom Intensity Proxy Score, detected 111 re-entry songs, measured avg post-comeback retention of 20.2 days.',
    impact: ['27,784 chart entries analysed', '111 fandom-driven re-entries detected', 'Avg comeback retention: 20.2 days'],
    tech:   ['Python','Pandas','Seaborn','Matplotlib','Streamlit','Spotify Data','Jupyter'],
    github: 'https://github.com/vjallewar5858',
    live:   'https://atlantic-south-korea-project-ldvckytufaupvymswvucb3.streamlit.app/',
    hasDashboard: true,
  },
  {
    id: 5,
    title: 'Virtual Personal Companion',
    tag:   'Automation · NLP',
    emoji: '🤖',
    color: ['#D6E8FF','#D6F5F0'],
    desc:  'Intelligent web app that scans Gmail via IMAP, detects event details using regex NLP, and auto-sends email/SMS reminders + syncs to Google Calendar. Integrates Twilio SMS, Google OAuth2, and travel booking deep-links (RedBus, IRCTC, MakeMyTrip).',
    impact: ['Gmail + Calendar + SMS integration', 'Zero-touch event detection', 'Full Streamlit UI — no terminal needed'],
    tech:   ['Python','Streamlit','Twilio','Google APIs','IMAP/SMTP','OAuth2','Regex NLP'],
    github: 'https://github.com/vjallewar5858',
    live:   null,
    hasDashboard: false,
  },
  {
    id: 6,
    title: 'Salesforce CI/CD Pipeline — Azure DevOps',
    tag:   'DevOps · Cloud',
    emoji: '⚡',
    color: ['#E8F0FF','#F0E8FF'],
    desc:  'Production-grade CI/CD pipeline for Salesforce metadata deployments using Azure DevOps, SFDX Git Delta & JWT authentication. Supports multi-environment delivery (Dev → Full Sandbox → Prod) with zero-touch delta deploys, SARIF code analysis, and automatic rollback via Git tags.',
    impact: ['40% faster release cycles', 'Delta-only deploys — no full-org overhead', 'Zero secrets in source control (JWT)'],
    tech:   ['Azure DevOps','Salesforce CLI','SFDX Git Delta','JWT Auth','YAML Pipelines','Docker'],
    github: 'https://github.com/vjallewar5858',
    live:   null,
    hasDashboard: false,
  },
];

const EXPERIENCE = [
  {
    role:    'Data Analyst Intern',
    company: 'Unified Mentor Pvt. Ltd',
    type:    'Remote',
    period:  'Apr 2026 – Present',
    color:   '#C4A8F5',
    points: [
      'End-to-end analysis on Factory Optimization project — cleaned multi-source production datasets using Python (Pandas, NumPy) to surface manufacturing bottlenecks.',
      'Designed interactive Power BI dashboards for factory KPIs (OEE, downtime, yield rates), reducing reporting turnaround by ~35%.',
      'Statistical analysis and correlation studies on operational variables → projected 12–15% improvement in process efficiency.',
    ],
  },
  {
    role:    'Software Engineer',
    company: 'Skillminds LLP',
    type:    'Nashik, Maharashtra',
    period:  'Feb 2025 – Mar 2026',
    color:   '#F5B8CE',
    points: [
      'Built and maintained structured data pipelines and web-scraping workflows using Python and Pandas for clean, analysis-ready datasets.',
      'Contributed to data validation and quality checks, documenting results and tracking performance metrics across iterative experiment cycles.',
      'Streamlined CI/CD on Azure DevOps and Docker, reducing deployment errors and improving data delivery reliability.',
    ],
  },
  {
    role:    'IT Associate',
    company: 'Yotta Data Center',
    type:    'Mumbai, Maharashtra',
    period:  'Jul 2024 – Feb 2025',
    color:   '#A8D8F5',
    points: [
      'Monitored and analysed infrastructure alerts across multi-environment deployments, identifying recurring patterns and anomalies.',
      'Built and maintained structured operational reports tracking performance trends and distributing stakeholder summaries.',
      'Alert frequency analysis contributed to an estimated 15–20% reduction in rollback incidents over the project lifecycle.',
    ],
  },
  {
    role:    'Web Development Intern',
    company: 'Alparambha Educational & Cultural Foundation',
    type:    'Nashik, Maharashtra',
    period:  'Apr 2024 – Jun 2024',
    color:   '#A8F5D8',
    points: [
      'Built a student financial literacy data portal using PHP and MySQL handling 500+ structured survey entries with server-side validation, normalized DB schema, and admin CSV export dashboard.',
      'Designed CRUD-based backend logic and optimized MySQL queries for multi-table joins, cutting average page load by 40%.',
    ],
  },
];

const CERTS = [
  { name: 'Data Analyst 101',           issuer: 'SimpliLearn',  year: '2026', color: '#E8D5FF', icon: '📊' },
  { name: 'AZ-900: Azure Fundamentals', issuer: 'Microsoft',    year: '2025', color: '#D5E8FF', icon: '☁️' },
  { name: 'AgentForce Specialist',      issuer: 'Salesforce',   year: '2025', color: '#FFE8D5', icon: '🤖' },
  { name: 'AWS Cloud Foundations',      issuer: 'AWS Academy',  year: '2023', color: '#D5FFE8', icon: '⚡' },
];

/* ══════════════════════════════════════════
   HOOKS
══════════════════════════════════════════ */
function useFadeUp() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function useCountUp(target, duration = 1400) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const steps = 35;
        let cur = 0;
        const inc = target / steps;
        const t = setInterval(() => {
          cur += inc;
          if (cur >= target) { setCount(target); clearInterval(t); }
          else setCount(Math.floor(cur));
        }, duration / steps);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return { ref, count };
}

/* ══════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled]  = useState(false);
  const [open, setOpen]          = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    { label: 'About',      id: 'about'      },
    { label: 'Projects',   id: 'projects'   },
    { label: 'Experience', id: 'experience' },
    { label: 'Contact',    id: 'contact'    },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '0 2rem',
      background: scrolled ? 'rgba(250,248,255,0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(180,150,255,0.15)' : 'none',
      transition: 'all 0.35s ease',
    }}>
      <div style={{
        maxWidth: 1080, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 66,
      }}>
        {/* Logo */}
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--text)' }}>
          VJ<span style={{ color: 'var(--rose)' }}>.</span>
        </div>

        {/* Desktop nav */}
        <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="hide-mobile">
          {links.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 14, fontWeight: 500, color: 'var(--text2)',
              fontFamily: 'var(--font-body)', padding: '4px 0',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = 'var(--rose)'}
            onMouseLeave={e => e.target.style.color = 'var(--text2)'}
            >{l.label}</button>
          ))}
          <a href={`mailto:${ME.email}`} className="btn-primary" style={{ padding: '9px 22px', fontSize: 13 }}>
            Hire Me
          </a>
        </div>

        {/* Mobile */}
        <button onClick={() => setOpen(!open)} className="hide-desktop" style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 22, color: 'var(--text)',
        }}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {open && (
        <div style={{
          background: 'rgba(250,248,255,0.97)', borderTop: '1px solid var(--border)',
          padding: '1rem 2rem 1.5rem',
        }}>
          {links.map(l => (
            <button key={l.id} onClick={() => go(l.id)} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 16, fontWeight: 500, color: 'var(--text2)',
              padding: '12px 0', borderBottom: '1px solid var(--border2)',
              fontFamily: 'var(--font-body)',
            }}>{l.label}</button>
          ))}
        </div>
      )}

      <style>{`.hide-desktop { display: none; } @media(max-width:768px){ .hide-desktop{display:block!important} }`}</style>
    </nav>
  );
}

/* ══════════════════════════════════════════
   HERO
══════════════════════════════════════════ */
function Hero() {
  return (
    <section id="about" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      padding: '110px 2rem 80px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Background blobs */}
      {[
        { w:500, h:500, top:'5%',  left:'-8%',  colors:'#E8D5FF,#FFD6E8', delay:'0s'  },
        { w:380, h:380, top:'55%', right:'-6%', colors:'#D6E8FF,#D6F5F0', delay:'2s'  },
        { w:260, h:260, top:'30%', left:'60%',  colors:'#FFE8D6,#E8D5FF', delay:'4s'  },
      ].map((b, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: b.w, height: b.h,
          top: b.top, left: b.left, right: b.right,
          background: `radial-gradient(circle, ${b.colors.split(',').map((c,j) => `${c} ${j*80}%`).join(',')}, transparent 100%)`,
          opacity: 0.55,
          animation: `blob 8s ease-in-out ${b.delay} infinite, float 7s ease-in-out ${b.delay} infinite`,
          pointerEvents: 'none',
          filter: 'blur(2px)',
        }} />
      ))}

      <div style={{ maxWidth: 1080, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 660, animation: 'fadeUp 0.8s ease both' }}>

          {/* Available badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(232,115,154,0.1)',
            border: '1px solid rgba(232,115,154,0.25)',
            color: 'var(--rose)', padding: '6px 16px',
            borderRadius: 20, fontSize: 12, fontWeight: 600,
            letterSpacing: 0.5, marginBottom: 28,
          }}>
            <span style={{
              width: 7, height: 7, borderRadius: '50%',
              background: '#5EC97A', display: 'inline-block',
              animation: 'blink 1.6s infinite',
            }} />
            Available for Freelance & Full-time
          </div>

          {/* Name */}
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(42px, 6.5vw, 72px)',
            fontWeight: 400, lineHeight: 1.1,
            marginBottom: 6, color: 'var(--text)',
            letterSpacing: '-0.5px',
          }}>
            Vaishnavi J
          </h1>

          {/* Role */}
          <p style={{
            fontSize: 16, fontWeight: 600, color: 'var(--lavender)',
            marginBottom: 16, letterSpacing: 0.3,
          }}>
            AI & Data Science Graduate · Data Analyst
          </p>

          {/* Summary */}
          <p style={{
            fontSize: 16, color: 'var(--text2)', lineHeight: 1.8,
            marginBottom: 36, maxWidth: 520,
          }}>
            {ME.summary}
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 44 }}>
            <button className="btn-primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
            </button>
            <a href={ME.cv} download className="btn-ghost"
               style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <FiDownload size={14} /> Download CV
            </a>
          </div>

          {/* Social links */}
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            {[
              { icon: <FiGithub size={16}/>,    href: ME.github,      label: 'GitHub'      },
              { icon: <FiLinkedin size={16}/>,   href: ME.linkedin,    label: 'LinkedIn'    },
              { icon: <SiHuggingface size={16}/>,href: ME.huggingface, label: 'HuggingFace' },
              { icon: <FiMail size={16}/>,       href: `mailto:${ME.email}`, label: 'Email' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                background: 'var(--surface)', border: '1px solid var(--border)',
                color: 'var(--text2)', textDecoration: 'none',
                padding: '8px 16px', borderRadius: 50,
                fontSize: 13, fontWeight: 500,
                backdropFilter: 'blur(8px)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--rose)'; e.currentTarget.style.color='var(--rose)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text2)'; }}>
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Floating data cards — decorative */}
        <div className="hide-mobile" style={{
          position: 'absolute', right: 0, top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>
          {[
            { label: 'Python · SQL · Power BI',    sub: 'Core Stack',        icon: '📊', delay: '0s'   },
            { label: 'Machine Learning · NLP',      sub: 'AI/ML',             icon: '🤖', delay: '0.3s' },
            { label: 'Azure · Salesforce · Docker', sub: 'Cloud & DevOps',    icon: '☁️', delay: '0.6s' },
          ].map((c, i) => (
            <div key={i} style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 16, padding: '14px 18px',
              backdropFilter: 'blur(16px)',
              animation: `fadeUp 0.6s ease ${c.delay} both, float ${5+i}s ease-in-out ${c.delay} infinite`,
              minWidth: 220,
            }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{c.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 2 }}>{c.label}</div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 500, letterSpacing: 0.5 }}>{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   STATS
══════════════════════════════════════════ */
function StatItem({ n, s, l }) {
  const { ref, count } = useCountUp(n);
  return (
    <div ref={ref} style={{ textAlign: 'center', padding: '1.5rem 2rem' }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(32px,5vw,46px)',
        fontWeight: 400,
        background: 'var(--grad2)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        lineHeight: 1,
      }}>
        {count}{s}
      </div>
      <div style={{ fontSize: 13, color: 'var(--text3)', marginTop: 6, fontWeight: 500, letterSpacing: 0.3 }}>{l}</div>
    </div>
  );
}

function Stats() {
  return (
    <section style={{ padding: '0 2rem' }}>
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div className="glass-card" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px,1fr))',
          borderRadius: 24,
          overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(155,127,212,0.1)',
        }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              borderRight: i < STATS.length - 1 ? '1px solid var(--border)' : 'none',
            }}>
              <StatItem {...s} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   SKILLS
══════════════════════════════════════════ */
function Skills() {
  const ref = useFadeUp();
  return (
    <section className="section" id="skills">
      <div className="container">
        <div ref={ref} className="fade-up">
          <div className="pill-label">Technical Arsenal</div>
          <h2 className="section-title">Skills & Tools</h2>
          <p className="section-sub" style={{ marginBottom: 40 }}>
            From raw data wrangling to ML models and interactive dashboards.
          </p>

          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text3)', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 14 }}>Core</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {CORE_SKILLS.map(s => (
                <span key={s} style={{
                  background: 'linear-gradient(135deg,rgba(196,168,245,0.18),rgba(232,115,154,0.12))',
                  border: '1px solid rgba(196,168,245,0.4)',
                  color: 'var(--lavender)', padding: '8px 18px',
                  borderRadius: 50, fontSize: 13, fontWeight: 600,
                  cursor: 'default', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.background='var(--grad2)'; e.target.style.color='white'; e.target.style.borderColor='transparent'; e.target.style.transform='translateY(-2px)'; }}
                onMouseLeave={e => { e.target.style.background='linear-gradient(135deg,rgba(196,168,245,0.18),rgba(232,115,154,0.12))'; e.target.style.color='var(--lavender)'; e.target.style.borderColor='rgba(196,168,245,0.4)'; e.target.style.transform='translateY(0)'; }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text3)', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 14 }}>Additional Tools & Platforms</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {OTHER_SKILLS.map(s => (
                <span key={s} style={{
                  background: 'var(--surface)', color: 'var(--text2)',
                  border: '1px solid var(--border)',
                  padding: '8px 18px', borderRadius: 50,
                  fontSize: 13, cursor: 'default',
                  backdropFilter: 'blur(8px)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.target.style.borderColor='var(--rose-light)'; e.target.style.color='var(--rose)'; e.target.style.transform='translateY(-2px)'; }}
                onMouseLeave={e => { e.target.style.borderColor='var(--border)'; e.target.style.color='var(--text2)'; e.target.style.transform='translateY(0)'; }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   PROJECT CARD (interactive — flip on hover)
══════════════════════════════════════════ */
function ProjectCard({ p, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      style={{
        perspective: '1200px',
        height: 320,
        animation: `fadeUp 0.6s ease ${index * 100}ms both`,
        cursor: 'pointer',
      }}
      onClick={() => setFlipped(!flipped)}
      title="Click to flip for details"
    >
      <div style={{
        width: '100%', height: '100%',
        position: 'relative',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.65s cubic-bezier(0.4,0.2,0.2,1)',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>

        {/* FRONT */}
        <div style={{
          position: 'absolute', width: '100%', height: '100%',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          background: `linear-gradient(145deg, ${p.color[0]}, ${p.color[1]})`,
          borderRadius: 24,
          border: '1px solid var(--border)',
          padding: '1.75rem',
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 4px 24px rgba(155,127,212,0.08)',
          transition: 'box-shadow 0.3s',
        }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
            <span style={{ fontSize: 36 }}>{p.emoji}</span>
            <span style={{
              background: 'rgba(255,255,255,0.65)',
              color: 'var(--lavender)', fontSize: 11, fontWeight: 700,
              padding: '4px 12px', borderRadius: 20,
              letterSpacing: 0.5, backdropFilter: 'blur(8px)',
            }}>{p.tag}</span>
          </div>

          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 18, fontWeight: 400,
            color: 'var(--text)', lineHeight: 1.3,
            marginBottom: 12, flex: 1,
          }}>{p.title}</h3>

          {/* Impact bullets */}
          <div style={{ marginBottom: 16 }}>
            {p.impact.map((imp, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                fontSize: 12, color: 'var(--text2)', marginBottom: 5,
              }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--rose)', flexShrink: 0 }} />
                {imp}
              </div>
            ))}
          </div>

          {/* Hint */}
          <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span>↻</span> Click to see details
          </div>
        </div>

        {/* BACK */}
        <div style={{
          position: 'absolute', width: '100%', height: '100%',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
          background: 'var(--surface)',
          backdropFilter: 'blur(20px)',
          borderRadius: 24,
          border: '1px solid var(--border)',
          padding: '1.75rem',
          display: 'flex', flexDirection: 'column',
          boxShadow: '0 4px 24px rgba(155,127,212,0.15)',
        }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 16, fontWeight: 400,
            color: 'var(--text)', marginBottom: 10, lineHeight: 1.3,
          }}>{p.title}</h3>

          <p style={{
            fontSize: 13, color: 'var(--text2)',
            lineHeight: 1.7, marginBottom: 14, flex: 1,
          }}>{p.desc}</p>

          {/* Tech pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {p.tech.map(t => (
              <span key={t} style={{
                background: 'rgba(155,127,212,0.1)',
                color: 'var(--lavender)', fontSize: 11,
                padding: '3px 10px', borderRadius: 20,
                border: '1px solid rgba(155,127,212,0.2)',
              }}>{t}</span>
            ))}
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: 10 }}>
            <a href={p.github} target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              background: 'var(--grad2)', color: 'white',
              padding: '8px 16px', borderRadius: 50,
              fontSize: 12, fontWeight: 600, textDecoration: 'none',
              border: 'none',
            }} onClick={e => e.stopPropagation()}>
              <FiGithub size={13} /> GitHub
            </a>
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                background: 'transparent',
                border: '1.5px solid var(--lavender2)',
                color: 'var(--lavender)', padding: '8px 16px',
                borderRadius: 50, fontSize: 12, fontWeight: 600,
                textDecoration: 'none',
              }} onClick={e => e.stopPropagation()}>
                <FiExternalLink size={13} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const ref = useFadeUp();
  return (
    <section id="projects" className="section" style={{ background: 'var(--bg2)' }}>
      <div className="container">
        <div ref={ref} className="fade-up" style={{ marginBottom: 52 }}>
          <div className="pill-label">Portfolio</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-sub">
            Click any card to flip and see the full story, tech stack, and links.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 20,
        }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   EXPERIENCE
══════════════════════════════════════════ */
function Experience() {
  const ref = useFadeUp();
  const [active, setActive] = useState(null);

  return (
    <section id="experience" className="section">
      <div className="container">
        <div ref={ref} className="fade-up" style={{ marginBottom: 52 }}>
          <div className="pill-label">Career</div>
          <h2 className="section-title">Experience</h2>
        </div>

        <div style={{ maxWidth: 760, position: 'relative' }}>
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: 9, top: 10, bottom: 10, width: 2,
            background: 'linear-gradient(to bottom, var(--rose), var(--lavender2), var(--periwinkle), var(--mint))',
            borderRadius: 2,
          }} />

          {EXPERIENCE.map((exp, i) => (
            <div key={i} style={{ paddingLeft: 40, paddingBottom: 32, position: 'relative' }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}>

              {/* Dot */}
              <div style={{
                position: 'absolute', left: 0, top: 8,
                width: 20, height: 20, borderRadius: '50%',
                background: active === i ? exp.color : 'white',
                border: `2.5px solid ${exp.color}`,
                transition: 'background 0.25s',
                zIndex: 1,
                boxShadow: active === i ? `0 0 12px ${exp.color}66` : 'none',
              }} />

              <div style={{
                background: active === i ? 'var(--surface)' : 'rgba(255,255,255,0.5)',
                border: `1px solid ${active === i ? exp.color + '55' : 'var(--border)'}`,
                borderLeft: `4px solid ${active === i ? exp.color : 'transparent'}`,
                borderRadius: 16,
                padding: '1.25rem 1.5rem',
                backdropFilter: 'blur(12px)',
                transition: 'all 0.3s ease',
                transform: active === i ? 'translateX(6px)' : 'translateX(0)',
                boxShadow: active === i ? `0 6px 28px ${exp.color}22` : 'none',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, color: 'var(--text)' }}>
                      {exp.role}
                    </span>
                    <span style={{ fontSize: 14, color: 'var(--text2)', marginLeft: 10 }}>
                      {exp.company} · {exp.type}
                    </span>
                  </div>
                  <span style={{
                    fontSize: 12, fontWeight: 600, color: 'var(--text3)',
                    background: `${exp.color}44`, padding: '3px 12px',
                    borderRadius: 20,
                  }}>{exp.period}</span>
                </div>
                <ul style={{ paddingLeft: 18 }}>
                  {exp.points.map((pt, j) => (
                    <li key={j} style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 4 }}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   CERTIFICATIONS
══════════════════════════════════════════ */
function Certifications() {
  const ref = useFadeUp();
  return (
    <section style={{ background: 'var(--bg2)', padding: '80px 0' }}>
      <div className="container">
        <div ref={ref} className="fade-up" style={{ marginBottom: 44 }}>
          <div className="pill-label">Credentials</div>
          <h2 className="section-title">Certifications</h2>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
        }}>
          {CERTS.map((c, i) => (
            <div key={i} style={{
              background: `linear-gradient(135deg, ${c.color}, white)`,
              border: '1px solid var(--border)',
              borderRadius: 20,
              padding: '1.5rem',
              animation: `fadeUp 0.6s ease ${i * 100}ms both`,
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(155,127,212,0.15)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='none'; }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{c.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--text)', marginBottom: 6, lineHeight: 1.3 }}>{c.name}</div>
              <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 8 }}>{c.issuer}</div>
              <div style={{
                display: 'inline-block', fontSize: 11, fontWeight: 700,
                color: 'var(--lavender)', background: 'rgba(155,127,212,0.1)',
                padding: '3px 12px', borderRadius: 20,
              }}>{c.year}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   CONTACT
══════════════════════════════════════════ */
function Contact() {
  const ref = useFadeUp();
  const [form, setForm] = useState({ name:'', email:'', message:'' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const link = `mailto:${ME.email}?subject=Portfolio Inquiry from ${form.name}&body=${encodeURIComponent(form.message + '\n\nFrom: ' + form.email)}`;
    window.open(link);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    width: '100%', padding: '11px 16px',
    border: '1.5px solid var(--border)', borderRadius: 12,
    fontSize: 14, fontFamily: 'var(--font-body)',
    outline: 'none', background: 'rgba(255,255,255,0.7)',
    color: 'var(--text)', transition: 'border-color 0.2s',
    backdropFilter: 'blur(8px)',
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ maxWidth: 620, margin: '0 auto', textAlign: 'center' }}>
          <div ref={ref} className="fade-up">
            <div className="pill-label" style={{ margin: '0 auto 16px' }}>Get in Touch</div>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="section-sub" style={{ margin: '0 auto 40px', textAlign: 'center' }}>
              Open to data analyst roles, freelance projects, and collaborations. Let's talk.
            </p>

            {/* Social buttons */}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 44 }}>
              {[
                { icon: <FiMail size={14}/>,       label: 'Email',       href: `mailto:${ME.email}`   },
                { icon: <FiLinkedin size={14}/>,    label: 'LinkedIn',    href: ME.linkedin             },
                { icon: <FiGithub size={14}/>,      label: 'GitHub',      href: ME.github               },
                { icon: <SiHuggingface size={14}/>, label: 'HuggingFace', href: ME.huggingface          },
              ].map(b => (
                <a key={b.label} href={b.href} target="_blank" rel="noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 7,
                  padding: '10px 20px', borderRadius: 50,
                  border: '1.5px solid var(--border)',
                  color: 'var(--text2)', textDecoration: 'none',
                  fontSize: 13, fontWeight: 600,
                  background: 'var(--surface)', backdropFilter: 'blur(8px)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background='var(--grad2)'; e.currentTarget.style.color='white'; e.currentTarget.style.borderColor='transparent'; e.currentTarget.style.transform='translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='var(--surface)'; e.currentTarget.style.color='var(--text2)'; e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='translateY(0)'; }}>
                  {b.icon} {b.label}
                </a>
              ))}
            </div>

            {/* Form */}
            <div className="glass-card" style={{ padding: '2rem', textAlign: 'left' }}>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text3)', display: 'block', marginBottom: 6, letterSpacing: 0.5 }}>NAME</label>
                    <input type="text" required placeholder="Your name"
                      value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor='var(--lavender2)'}
                      onBlur={e => e.target.style.borderColor='var(--border)'}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text3)', display: 'block', marginBottom: 6, letterSpacing: 0.5 }}>EMAIL</label>
                    <input type="email" required placeholder="your@email.com"
                      value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor='var(--lavender2)'}
                      onBlur={e => e.target.style.borderColor='var(--border)'}
                    />
                  </div>
                </div>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text3)', display: 'block', marginBottom: 6, letterSpacing: 0.5 }}>MESSAGE</label>
                  <textarea required rows={5} placeholder="Tell me about your project or role..."
                    value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor='var(--lavender2)'}
                    onBlur={e => e.target.style.borderColor='var(--border)'}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '13px', fontSize: 15 }}>
                  {sent ? '✓ Message Sent!' : 'Send Message →'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   FOOTER
══════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{
      background: 'var(--text)',
      color: 'var(--text3)',
      padding: '2.5rem 2rem',
      textAlign: 'center',
    }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'white', marginBottom: 8 }}>
        VJ<span style={{ color: 'var(--rose)' }}>.</span>
      </div>
      <p style={{ fontSize: 13, marginBottom: 4 }}>
        Vaishnavi Jallewar · AI & Data Science · Nashik, Maharashtra
      </p>
      <p style={{ fontSize: 12 }}>
        © {new Date().getFullYear()} · Built with React · Open to opportunities
      </p>
    </footer>
  );
}

/* ══════════════════════════════════════════
   BACK TO TOP
══════════════════════════════════════════ */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      style={{
        position: 'fixed', bottom: 28, right: 28, zIndex: 999,
        width: 46, height: 46, borderRadius: '50%',
        background: 'var(--grad2)', color: 'white',
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(232,115,154,0.4)',
        animation: 'fadeUp 0.3s ease',
        transition: 'transform 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.transform='translateY(-3px) scale(1.05)'}
      onMouseLeave={e => e.currentTarget.style.transform='translateY(0) scale(1)'}
    >
      <FiArrowUp size={18} />
    </button>
  );
}

/* ══════════════════════════════════════════
   ROOT
══════════════════════════════════════════ */
export default function Portfolio() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
