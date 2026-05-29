'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Code2,
  Globe,
  Handshake,
  Mail,
  Monitor,
  Phone,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  SunMedium,
  MoonStar,
  MessageSquareQuote,
  Users,
  Workflow,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const services = [
  { title: 'Web Development', icon: Code2, desc: 'Fast, premium websites and portals crafted for growth.' },
  { title: 'UI/UX Design', icon: Palette, desc: 'Elegant interfaces with smooth navigation and conversion-ready flows.' },
  { title: 'Branding & Graphics', icon: BadgeCheck, desc: 'Visual identities that build trust and stand out in crowded markets.' },
  { title: 'School Management Systems', icon: Building2, desc: 'Digital school operations with admissions, finance, and reporting.' },
  { title: 'Sacco & Business Systems', icon: Briefcase, desc: 'Tools that streamline loans, savings, and internal operations.' },
  { title: 'Portfolio Websites', icon: Globe, desc: 'Personal and corporate sites designed for credibility and leads.' },
  { title: 'Social Media Management', icon: MessageSquareQuote, desc: 'Content strategies and creatives to keep brands visible.' },
  { title: 'Business Automation', icon: Workflow, desc: 'Automations that save time, reduce manual effort, and scale teams.' },
];

const team = [
  { name: 'Titus', role: 'Founder & Strategy Lead', bio: 'Guides vision, partnerships, and business growth with a future-first mindset.' },
  { name: 'Freddie', role: 'Backend Developer', bio: 'Builds robust systems and automation layers that keep operations secure.' },
  { name: 'Emjay', role: 'UI/UX Designer', bio: 'Creates user-centered experiences with clarity, emotion, and speed.' },
  { name: 'Frank', role: 'QA & Research', bio: 'Ensures quality, user insight, and strategic validation for every release.' },
  { name: 'Collins', role: 'Frontend Developer', bio: 'Turns product vision into modern, responsive, and elegant frontends.' },
  { name: 'Shannon', role: 'Branding & Media Lead', bio: 'Shapes identity, storytelling, and digital presence with a polished voice.' },
];

const projects = [
  { title: 'School Management System', tag: 'Education Tech', desc: 'A scalable platform for schools, attendance, fees, and reporting.', tech: 'Next.js · Supabase · Tailwind' },
  { title: 'Sacco Loan System', tag: 'Fintech', desc: 'A secure solution for loan applications, member dashboards, and tracking.', tech: 'React · Node · PostgreSQL' },
  { title: 'Restaurant Website', tag: 'Hospitality', desc: 'A premium restaurant site focused on food visuals and online bookings.', tech: 'Framer Motion · Tailwind · CMS' },
  { title: 'Business Portfolio', tag: 'Corporate', desc: 'A modern portfolio for a fast-moving brand or agency.', tech: 'Next.js · TypeScript · SEO' },
  { title: 'Digital Branding Project', tag: 'Brand Design', desc: 'A bold visual identity system for startups and digital products.', tech: 'Figma · Illustrator · Brand Kit' },
];

const testimonials = [
  { name: 'Asha M.', company: 'BrightPath Academy', quote: 'Their team delivered a school portal that feels premium and is easy for our staff to use every day.' },
  { name: 'Daniel K.', company: 'Apex Savings Co-op', quote: 'The automation and system design helped us improve response time and member experience quickly.' },
  { name: 'Lilian W.', company: 'UrbanFlare Studio', quote: 'The design quality, communication, and execution are on a global standard level.' },
];

export default function Home() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const stored = window.localStorage.getItem('nexora-theme') as 'dark' | 'light' | null;
    if (stored) setTheme(stored);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    window.localStorage.setItem('nexora-theme', theme);
  }, [theme]);

  return (
    <main className="relative overflow-hidden text-white">
      <div className="absolute inset-0 -z-10 opacity-70">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/8 bg-black/70 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
          <a href="#top" className="text-xl font-semibold tracking-[0.25em] text-cyan-100">NEXORA</a>
          <div className="hidden gap-6 text-sm text-slate-200 md:flex">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#team">Team</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#contact">Contact</a>
          </div>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="rounded-full border border-white/10 bg-white/10 p-2 text-slate-100 shadow-lg transition hover:bg-white/20"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <SunMedium size={18} /> : <MoonStar size={18} />}
          </button>
        </nav>
      </header>

      <section id="top" className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-10 px-4 py-12 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-100">Kenyan digital startup · youth-driven · global standards</p>
          <h1 className="max-w-2xl text-4xl font-black tracking-tight text-white md:text-6xl">Building Digital Solutions for the Future</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-200 md:text-xl">Nexora Technologies helps businesses, startups, schools, and organizations grow through modern web development, branding, and automation systems.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:scale-[1.02]">Get Started <ArrowRight size={16} /></a>
            <a href="#portfolio" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20">View Portfolio</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-4 text-sm text-slate-200">
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Web + Branding</span>
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Automation Systems</span>
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2">Startup Growth</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="glass-card p-6 md:p-8">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black p-6 shadow-2xl shadow-cyan-500/10">
            <div className="flex items-center justify-between text-sm text-cyan-100"><span>Live Innovation Hub</span><Sparkles size={16} /></div>
            <div className="mt-6 grid gap-4">
              {["Digital Products", "Brand Systems", "Automation", "Scalable Growth"].map((item, idx) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4 shadow-inner shadow-black/30">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-100">{item}</span>
                    <span className="text-cyan-200">0{idx + 1}</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-gradient-to-r from-cyan-400/30 via-violet-500/40 to-fuchsia-500/30" />
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-cyan-400/15 bg-cyan-400/10 p-4 text-slate-100">We combine design, engineering, and strategy to help ambitious brands move faster and smarter.</div>
          </div>
        </motion.div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">About Nexora</p>
            <h2 className="section-title mt-3">A youth-driven digital solutions company focused on innovation, technology, and growth.</h2>
            <p className="mt-5 muted">Nexora Technologies is a Kenyan-based startup built by six young innovators who believe in solving real business problems with modern digital tools, thoughtful design, and disciplined execution.</p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              ['Mission', 'To deliver smart, innovative, and reliable technology solutions that help businesses and institutions grow with confidence.'],
              ['Vision', 'To become a leading African digital innovation partner known for excellence, impact, and scalable technology.'],
              ['Core Values', 'Innovation, teamwork, discipline, professionalism, consistency, and growth guide everything we do.'],
              ['Why It Matters', 'We combine creativity and engineering to build systems that are elegant, useful, and future-ready.'],
            ].map(([title, text]) => (
              <motion.article key={title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6">
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-slate-200">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Services</p>
            <h2 className="section-title mt-3">Professional services for modern businesses and ambitious brands.</h2>
          </div>
          <ShieldCheck className="hidden text-cyan-100 md:block" size={26} />
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article key={service.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.03 }} whileHover={{ y: -6 }} className="glass-card p-6">
                <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-br from-cyan-400/12 to-violet-500/10 p-3 text-cyan-100"><Icon size={20} /></div>
                <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-slate-200">{service.desc}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="team" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Team</p>
        <h2 className="section-title mt-3">Meet the innovators behind Nexora Technologies.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {team.map((person, index) => (
            <motion.article key={person.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass-card p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/25 via-violet-500/25 to-fuchsia-400/25 text-xl font-semibold text-white">{person.name[0]}</div>
                <div>
                  <h3 className="text-xl font-semibold text-white">{person.name}</h3>
                  <p className="text-sm text-cyan-100">{person.role}</p>
                </div>
              </div>
              <p className="mt-4 text-slate-200">{person.bio}</p>
              <div className="mt-5 flex gap-3 text-cyan-100">{['in', 'dr', 'gh'].map((icon) => <span key={icon} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs">{icon}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="portfolio" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Portfolio</p>
        <h2 className="section-title mt-3">Demo projects designed to impress and convert.</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass-card overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-cyan-400/14 via-violet-500/10 to-fuchsia-500/12 p-6">
                <div className="h-full rounded-2xl border border-white/10 bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-cyan-100">{project.tag}</p>
                  <div className="mt-4 h-2 w-14 rounded-full bg-cyan-300/80" />
                  <div className="mt-2 h-2 w-24 rounded-full bg-white/20" />
                  <div className="mt-2 h-2 w-20 rounded-full bg-white/10" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-slate-200">{project.desc}</p>
                <p className="mt-4 text-sm text-cyan-100">{project.tech}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-50">Live Demo <ArrowRight size={14} /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.article initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Why Choose Us</p>
            <h2 className="section-title mt-3">Trusted by ambitious brands that want premium digital growth.</h2>
            <p className="mt-5 text-slate-200">We blend modern design, reliable engineering, and startup energy to create high-impact systems for the next phase of business.</p>
          </motion.article>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              ['120+', 'Projects Completed'],
              ['98%', 'Client Satisfaction'],
              ['6', 'Team Members'],
              ['15+', 'Technologies Used'],
            ].map(([value, label]) => (
              <motion.article key={label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6 text-center">
                <p className="text-4xl font-black text-cyan-100">{value}</p>
                <p className="mt-2 text-slate-200">{label}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Testimonials</p>
        <h2 className="section-title mt-3">What clients say about working with Nexora Technologies.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article key={item.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="glass-card p-6">
              <div className="flex items-center gap-2 text-cyan-100"><Star size={16} /><Star size={16} /><Star size={16} /><Star size={16} /><Star size={16} /></div>
              <p className="mt-4 text-slate-200">“{item.quote}”</p>
              <p className="mt-5 text-sm font-semibold text-white">{item.name}</p>
              <p className="text-sm text-slate-300">{item.company}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">
          <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">Contact</p>
            <h2 className="section-title mt-3">Let’s build something remarkable together.</h2>
            <p className="mt-5 text-slate-200">Reach out for websites, branding, automation, and digital systems designed for growth in Kenya and beyond.</p>
            <ul className="mt-6 space-y-4 text-slate-100">
              <li className="flex items-center gap-3"><Mail size={18} className="text-cyan-100" /> hello@nexoratech.co.ke</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-cyan-100" /> +254 700 000 000</li>
              <li className="flex items-center gap-3"><Building2 size={18} className="text-cyan-100" /> Nairobi, Kenya</li>
            </ul>
            <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-400/20 px-5 py-3 text-emerald-100 border border-emerald-400/20">WhatsApp Us</a>
          </motion.article>

          <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-card p-6 md:p-8">
            <form className="space-y-4">
              <input className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none ring-0 placeholder:text-slate-400" placeholder="Full Name" />
              <input className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-slate-400" placeholder="Email Address" />
              <input className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-slate-400" placeholder="Company / Organization" />
              <textarea rows={4} className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-slate-400" placeholder="Tell us about your project" />
              <button type="button" className="rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3 font-semibold text-slate-950">Send Message</button>
            </form>
          </motion.article>
        </div>
        <motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mt-8 glass-card p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h3 className="text-xl font-semibold text-white">Location</h3>
              <p className="mt-3 text-slate-200">Nairobi, Kenya — serving startups, schools, businesses, and growing brands across East Africa.</p>
            </div>
            <div className="h-56 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-6 text-slate-300">Google Maps placeholder · interactive map integration can be added for live office directions.</div>
          </div>
        </motion.article>
      </section>

      <footer className="border-t border-white/8 bg-black/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:px-8 lg:grid-cols-[1.1fr_0.8fr_0.9fr]">
          <div>
            <h3 className="text-xl font-semibold text-white">Nexora Technologies</h3>
            <p className="mt-4 text-slate-200">A youth-driven digital company building future-ready websites, systems, branding, and automation with premium standards.</p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-[0.25em] text-cyan-100">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-slate-200">
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#portfolio">Portfolio</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-[0.25em] text-cyan-100">Newsletter</h4>
            <p className="mt-4 text-slate-200">Get growth updates, launches, and innovation notes from our team.</p>
            <div className="mt-4 flex gap-2"><input className="w-full rounded-full border border-white/10 bg-white/10 px-4 py-3 text-white placeholder:text-slate-400" placeholder="Email address" /><button className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-4 py-3 text-slate-950 font-semibold">Go</button></div>
          </div>
        </div>
        <div className="border-t border-white/8 px-4 py-4 text-center text-slate-300 md:px-8">© 2026 Nexora Technologies. Built for the future of digital growth.</div>
      </footer>
    </main>
  );
}
