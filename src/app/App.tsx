import { useState, useEffect, useRef } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import profilePhoto from "@/imports/WhatsApp_Image_2026-06-16_at_4.28.14_PM.jpeg";
import {
  Mail,
  Linkedin,
  Download,
  ChevronDown,
  Menu,
  X,
  Database,
  Cloud,
  Code2,
  BarChart3,
  GraduationCap,
  Award,
  ExternalLink,
  Brain,
  Globe,
  Terminal,
  CheckCircle2,
  MapPin,
  Calendar,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  { name: "Python", icon: <Terminal size={20} />, level: 75, color: "bg-blue-500" },
  { name: "SQL", icon: <Database size={20} />, level: 70, color: "bg-indigo-500" },
  { name: "Azure Cloud", icon: <Cloud size={20} />, level: 65, color: "bg-sky-500" },
  { name: "Data Engineering", icon: <BarChart3 size={20} />, level: 60, color: "bg-blue-600" },
  { name: "HTML / CSS", icon: <Globe size={20} />, level: 80, color: "bg-cyan-500" },
  { name: "Problem Solving", icon: <Brain size={20} />, level: 85, color: "bg-violet-500" },
];

const CERTIFICATIONS = [
  {
    title: "Microsoft Azure Fundamentals",
    issuer: "Microsoft",
    status: "Completed",
    icon: <Cloud size={18} />,
  },
];

const RESUME_URL = "/Lakshya-Varshney-Resume.pdf";

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const handler = () => {
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(id);
          return;
        }
      }
      setActive(ids[0]);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
    >
      {children}
    </div>
  );
}

function SectionHeading({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-14 text-center">
      <span className="inline-block text-xs font-semibold tracking-widest text-blue-600 uppercase mb-3 px-3 py-1 bg-blue-50 rounded-full">
        {label}
      </span>
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 leading-tight">{title}</h2>
      {subtitle && <p className="text-muted-foreground max-w-xl mx-auto text-base">{subtitle}</p>}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(NAV_LINKS.map((l) => l.href.slice(1)));

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      {/* NAV */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(15,23,42,0.07)" : "none",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollTo("#home")}
            className="text-base font-bold text-slate-900 tracking-tight"
          >
            LV<span className="text-blue-600">.</span>
          </button>
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`px-3 py-1.5 text-sm rounded-lg transition-colors duration-200 font-medium ${
                  active === link.href.slice(1)
                    ? "text-blue-600 bg-blue-50"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          style={{
            maxHeight: menuOpen ? "400px" : "0",
            overflow: "hidden",
            transition: "max-height 0.3s ease",
            background: "rgba(255,255,255,0.96)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="px-6 pb-5 pt-2 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex items-center pt-16 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #f8faff 0%, #eff6ff 40%, #f0f9ff 100%)",
        }}
      >
        {/* Background geometry */}
        <div
          className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
          style={{ background: "radial-gradient(circle, #bfdbfe 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #c7d2fe 0%, transparent 70%)" }}
        />

        <div className="max-w-6xl mx-auto px-6 py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full mb-6"
                style={{ opacity: 0, animation: "fadeUp 0.6s ease 0.1s forwards" }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                Available for opportunities
              </div>
              <h1
                className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-4"
                style={{ opacity: 0, animation: "fadeUp 0.6s ease 0.2s forwards" }}
              >
                Lakshya
                <br />
                <span className="text-blue-600">Varshney</span>
              </h1>
              <p
                className="text-lg font-medium text-slate-600 mb-5"
                style={{ opacity: 0, animation: "fadeUp 0.6s ease 0.3s forwards" }}
              >
                B.Tech Computer Science Student &nbsp;·&nbsp; Data Analysis Enthusiast
              </p>
              <p
                className="text-slate-500 leading-relaxed mb-8 max-w-lg text-sm"
                style={{ opacity: 0, animation: "fadeUp 0.6s ease 0.4s forwards" }}
              >
                Pursuing a Bachelor of Technology in Computer Science at GLA University.
                Passionate about technology, data analysis, cloud computing, and continuous
                learning. Dedicated to building practical solutions and expanding technical
                expertise through projects and certifications.
              </p>
              <div
                className="flex flex-wrap gap-3"
                style={{ opacity: 0, animation: "fadeUp 0.6s ease 0.5s forwards" }}
              >
                <button
                  onClick={() => scrollTo("#projects")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
                >
                  View Projects <ExternalLink size={14} />
                </button>
                <button
                  onClick={() => scrollTo("#contact")}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-700 text-sm font-semibold border border-slate-200 hover:border-blue-200 hover:text-blue-600 transition-colors"
                >
                  Contact Me <Mail size={14} />
                </button>
                <a
                  href={RESUME_URL}
                  download="Lakshya-Varshney-Resume.pdf"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-700 text-sm font-semibold border border-slate-200 hover:border-blue-200 hover:text-blue-600 transition-colors"
                >
                  Resume <Download size={14} />
                </a>
              </div>
            </div>

            {/* Profile image */}
            <div
              className="flex justify-center lg:justify-end"
              style={{ opacity: 0, animation: "fadeUp 0.7s ease 0.3s forwards" }}
            >
              <div className="relative">
                <div
                  className="w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-blue-100"
                >
                  <ImageWithFallback
                    src={profilePhoto}
                    alt="Lakshya Varshney - Computer Science Student"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="flex justify-center mt-20">
            <button
              onClick={() => scrollTo("#about")}
              className="flex flex-col items-center gap-2 text-slate-400 hover:text-blue-600 transition-colors group"
              aria-label="Scroll down"
            >
              <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
              <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionHeading
              label="About Me"
              title="A curious mind building real things"
              subtitle="Here is a bit more about who I am and what drives me."
            />
          </Reveal>
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3 space-y-5">
              <Reveal delay={100}>
                <p className="text-slate-600 leading-relaxed">
                  I am Lakshya Varshney, a first-year B.Tech Computer Science student at GLA
                  University, Mathura. My academic journey began with a fascination for how data
                  can tell stories and how software can translate ideas into tangible impact.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-slate-600 leading-relaxed">
                  I am actively building expertise in data analysis and cloud technologies,
                  particularly the Microsoft Azure ecosystem. My goal is to bridge the gap
                  between raw data and meaningful insight — writing clean code, designing
                  intelligent pipelines, and contributing to projects that solve real problems.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <p className="text-slate-600 leading-relaxed">
                  Outside coursework, I pursue certifications and personal projects to stay ahead
                  of the curve. I believe that continuous learning is the foundation of a great
                  engineering career — and I am just getting started.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 gap-4">
              {[
                { icon: <BarChart3 size={22} />, label: "Data Analysis", desc: "Extract insight from raw data" },
                { icon: <Cloud size={22} />, label: "Cloud Computing", desc: "Azure ecosystem & services" },
                { icon: <Code2 size={22} />, label: "Software Dev", desc: "Python, SQL, web basics" },
                { icon: <Brain size={22} />, label: "Emerging Tech", desc: "AI, deepfake detection & more" },
              ].map((item, i) => (
                <Reveal key={item.label} delay={i * 80}>
                  <div className="bg-background border border-border rounded-2xl p-5 hover:border-blue-200 hover:shadow-sm transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {item.icon}
                    </div>
                    <p className="text-sm font-bold text-slate-800 mb-1">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-28 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionHeading label="Education" title="Academic Journey" />
          </Reveal>
          <div className="max-w-2xl mx-auto">
            <Reveal delay={100}>
              <div className="relative pl-8">
                {/* Timeline line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-blue-100" />
                {/* Dot */}
                <div className="absolute left-0 top-6 w-3 h-3 rounded-full bg-blue-600 border-2 border-white shadow-sm -translate-x-1/2" />

                <div className="bg-white border border-border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <GraduationCap size={18} className="text-blue-600" />
                        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Currently Pursuing</span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">
                        Bachelor of Technology (B.Tech)
                      </h3>
                      <p className="text-base font-semibold text-blue-600 mb-3">
                        Computer Science & Engineering
                      </p>
                      <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                        <MapPin size={14} />
                        GLA University, Mathura, India
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Calendar size={14} />
                        2025 – 2029 (Expected)
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-100">
                        <CheckCircle2 size={12} />
                        Active
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Key Areas of Study</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Data Structures", "Algorithms", "Database Systems", "Cloud Computing",
                        "Operating Systems", "Computer Networks", "Machine Learning",
                      ].map((tag) => (
                        <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionHeading
              label="Skills"
              title="Technical Toolkit"
              subtitle="Skills I have developed through coursework, certifications, and projects."
            />
          </Reveal>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {SKILLS.map((skill, i) => (
              <Reveal key={skill.name} delay={i * 60}>
                <div className="flex items-center gap-3 px-6 py-4 bg-background border border-border rounded-2xl hover:border-blue-300 hover:bg-blue-50 hover:shadow-sm transition-all group cursor-default">
                  <span className="text-blue-500 group-hover:text-blue-600 transition-colors">
                    {skill.icon}
                  </span>
                  <span className="text-sm font-semibold text-slate-700 group-hover:text-blue-700 transition-colors whitespace-nowrap">
                    {skill.name}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-blue-200 text-xs font-semibold tracking-widest uppercase mb-3 block">What I Do</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                  Data Analysis &<br />Intelligent Systems
                </h2>
                <p className="text-blue-100 text-sm leading-relaxed">
                  Analyze and interpret data to uncover meaningful insights, trends, and patterns
                  that support informed decision-making. From raw datasets to actionable dashboards,
                  I translate complexity into clarity.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <BarChart3 size={20} />, title: "Data Visualization", desc: "Charts, dashboards, KPI reports" },
                  { icon: <Database size={20} />, title: "Database Querying", desc: "SQL, relational data models" },
                  { icon: <Cloud size={20} />, title: "Cloud Pipelines", desc: "Azure data services" },
                  { icon: <Code2 size={20} />, title: "Python Scripting", desc: "Pandas, NumPy, automation" },
                ].map((s, i) => (
                  <Reveal key={s.title} delay={i * 70}>
                    <div className="bg-white/10 rounded-2xl p-4 border border-white/10 hover:bg-white/20 transition-colors">
                      <div className="text-blue-200 mb-3">{s.icon}</div>
                      <p className="text-white text-sm font-bold mb-1">{s.title}</p>
                      <p className="text-blue-200 text-xs">{s.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionHeading
              label="Projects"
              title="Things I Have Built"
              subtitle="Real-world projects that apply theoretical concepts to practical problems."
            />
          </Reveal>
          <div className="max-w-3xl mx-auto">
            <Reveal delay={100}>
              <div className="bg-background border border-border rounded-3xl overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all group">
                <div className="relative h-52 bg-slate-100 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&h=300&fit=crop&auto=format"
                    alt="SATYA deepfake detection AI project"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-6">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white">
                      <Brain size={11} /> AI / Machine Learning
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-2">SATYA</h3>
                  <p className="text-sm font-medium text-blue-600 mb-4">Deepfake Audio & Video Detection</p>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    SATYA is an AI-based system designed to classify and detect deepfake audio and
                    video content. The project focuses on identifying manipulated media and improving
                    content authenticity verification through intelligent detection techniques,
                    addressing the growing challenge of synthetic media misinformation.
                  </p>
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Technologies Used</p>
                    <div className="flex flex-wrap gap-2">
                      {["Python", "Deep Learning", "Computer Vision", "Audio Processing", "TensorFlow", "OpenCV"].map((t) => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-medium border border-blue-100">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors group/btn">
                    Learn More
                    <ExternalLink size={14} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Placeholder for future projects */}
            <Reveal delay={200}>
              <div className="mt-5 border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center hover:border-blue-200 transition-colors group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center mx-auto mb-3 transition-colors">
                  <Code2 size={20} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                </div>
                <p className="text-slate-400 text-sm font-medium">More projects coming soon</p>
                <p className="text-slate-300 text-xs mt-1">Currently in development</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="py-28 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionHeading
              label="Certifications"
              title="Credentials & Achievements"
              subtitle="Continuous learning documented through industry-recognized certifications."
            />
          </Reveal>
          <div className="grid md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 80}>
                <div className="bg-white border border-border rounded-2xl p-6 hover:border-blue-200 hover:shadow-sm transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {cert.icon}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1 leading-snug">{cert.title}</h4>
                  <p className="text-xs text-slate-500 mb-3">{cert.issuer}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                    <CheckCircle2 size={10} />
                    {cert.status}
                  </span>
                </div>
              </Reveal>
            ))}

            {/* Empty card for future cert */}
            <Reveal delay={240}>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-blue-200 transition-colors group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center mx-auto mb-4 transition-colors">
                  <Award size={18} className="text-slate-300 group-hover:text-blue-400 transition-colors" />
                </div>
                <p className="text-xs text-slate-400 font-medium">Next certification<br />in progress…</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <SectionHeading
              label="Contact"
              title="Let's Connect"
              subtitle="Whether you have an opportunity, a question, or just want to say hi — my inbox is open."
            />
          </Reveal>
          <div className="max-w-xl mx-auto grid gap-4">
            <Reveal delay={100}>
              <a
                href="mailto:lakshyavarshneylv16@gmail.com"
                className="flex items-center gap-4 bg-background border border-border rounded-2xl px-6 py-5 hover:border-blue-200 hover:shadow-sm transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors flex-shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Email</p>
                  <p className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    lakshyavarshneylv16@gmail.com
                  </p>
                </div>
                <ExternalLink size={14} className="ml-auto text-slate-300 group-hover:text-blue-400 transition-colors" />
              </a>
            </Reveal>

            <Reveal delay={150}>
              <a
                href="https://www.linkedin.com/in/lakshya-varshney-9268083a1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-background border border-border rounded-2xl px-6 py-5 hover:border-blue-200 hover:shadow-sm transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors flex-shrink-0">
                  <Linkedin size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">LinkedIn</p>
                  <p className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                    Lakshya Varshney
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">www.linkedin.com/in/lakshya-varshney-9268083a1</p>
                </div>
                <ExternalLink size={14} className="ml-auto text-slate-300 group-hover:text-blue-400 transition-colors" />
              </a>
            </Reveal>

            <Reveal delay={200}>
              <a
                href={RESUME_URL}
                download="Lakshya-Varshney-Resume.pdf"
                className="flex items-center gap-4 bg-blue-600 rounded-2xl px-6 py-5 hover:bg-blue-700 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center text-white flex-shrink-0">
                  <Download size={22} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider mb-0.5">Resume</p>
                  <p className="text-sm font-bold text-white">Download CV</p>
                </div>
                <Download size={14} className="ml-auto text-blue-300 group-hover:text-white transition-colors" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="text-white font-extrabold text-lg mb-2">
                Lakshya<span className="text-blue-400"> Varshney</span>
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                B.Tech CS student at GLA University. Building with data, curiosity, and code.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Quick Links</p>
              <div className="grid grid-cols-2 gap-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="text-left text-sm text-slate-400 hover:text-blue-400 transition-colors py-0.5"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Connect</p>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/lakshya-varshney-9268083a1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="mailto:lakshyavarshneylv16@gmail.com"
                  className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-red-600 hover:text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail size={16} />
                </a>
                <a
                  href={RESUME_URL}
                  download="Lakshya-Varshney-Resume.pdf"
                  className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-500 hover:text-white transition-colors"
                  aria-label="Download Resume"
                >
                  <Download size={16} />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} Lakshya Varshney. All rights reserved.
            </p>
            <p className="text-xs text-slate-600">
              Built with React · Tailwind CSS · Lucide Icons
            </p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 0; }
      `}</style>
    </div>
  );
}
