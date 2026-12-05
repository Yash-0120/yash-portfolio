import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, Download, Menu, X, MapPin, Linkedin, Github, Code2, Braces, PanelsTopLeft, Server, Database, BrainCircuit, Layers, GitBranch, Users, ShieldCheck, LockKeyhole, GraduationCap, Award, Mail, Phone, Check, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import resume from "@/assets/resume.pdf.asset.json";
import profile from "@/assets/profile.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Yash Varpe | Computer Engineering & Full-Stack Development" },
    { name: "description", content: "Explore Yash Varpe’s full-stack development projects, technical skills and education. Computer Engineering student in Pune, open to software engineering internships." },
    { property: "og:title", content: "Yash Varpe | Full-Stack Developer" },
    { property: "og:description", content: "Building practical, secure software solutions. Explore Yash’s projects, skills and experience." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Portfolio,
});

const navigation = ["Home", "About", "Skills", "Projects", "Education", "Certifications", "Contact"];
const skills = [
  { title: "Programming", icon: Braces, items: ["Python", "Java", "C++", "JavaScript"] },
  { title: "Frontend", icon: PanelsTopLeft, items: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "React.js"] },
  { title: "Backend", icon: Server, items: ["FastAPI", "Node.js", "Express.js", "REST APIs"] },
  { title: "Databases", icon: Database, items: ["MySQL", "PostgreSQL", "SQLite", "SQL"] },
  { title: "AI / ML", icon: BrainCircuit, items: ["Machine Learning Fundamentals", "OCR", "NLP"] },
  { title: "Core Concepts", icon: Layers, items: ["OOP", "DBMS", "SDLC", "Data Structures"] },
  { title: "Developer Tools", icon: GitBranch, items: ["Git", "GitHub", "Visual Studio Code"] },
  { title: "Soft Skills", icon: Users, items: ["Analytical Thinking", "Problem-Solving", "Communication", "Teamwork"] },
];
const projects = [
  { title: "PrivacyLens Pro", subtitle: "Multimodal Privacy Intelligence Platform", icon: ShieldCheck, progress: true, technologies: ["Python", "FastAPI", "React.js", "OpenCV", "OCR", "NLP", "PostgreSQL"], description: "AI-powered platform designed to detect Personally Identifiable Information in documents and images using OCR and NLP.", features: ["Context-aware privacy risk assessment", "Visual PII detection", "Automated sensitive-data redaction", "Risk visualization dashboard"] },
  { title: "IntentLock AI", subtitle: "Transaction Security and Authorization System", icon: LockKeyhole, progress: false, technologies: ["Python", "FastAPI", "React.js", "JavaScript", "SQLite", "REST APIs"], description: "Full-stack prototype that validates purchase requests against predefined user-approved conditions.", features: ["Product identity & merchant validation", "Spending limits & approval expiry", "One-time authorization IDs", "Secure transaction authorization"] },
  { title: "Campus Recruitment", subtitle: "Campus Recruitment Management System", icon: GraduationCap, progress: false, technologies: ["React.js", "Node.js", "Express.js", "MySQL"], description: "Centralized platform to manage student profiles, companies, recruitment drives and job applications.", features: ["Student & company management", "Relational SQL operations", "Eligibility checking", "Application tracking"] },
];
const certifications = [
  { title: "SQL Certification", organization: "HackerRank", icon: Database },
  { title: "Full-Stack Web Development", organization: "Udemy", icon: Code2 },
  { title: "Applied Skills – AI", organization: "Microsoft", icon: BrainCircuit },
  { title: "10 Skill Badges", organization: "Google Cloud · 2026", icon: Award },
];

function Brand() {
  return <a href="#home" className="brand" aria-label="Yash Varpe home"><span className="brand-mark">YV.</span><span className="brand-name">Yash Varpe<span className="text-primary">.</span></span></a>;
}
function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div><p className="eyebrow">{eyebrow}</p><h2 className="section-heading">{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}
function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-15% 0px -60% 0px" });
    for (const name of navigation) {
      const section = document.getElementById(name.toLowerCase());
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return <>
    <header className="site-header"><div className="container-wide header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(name => <a key={name} href={`#${name.toLowerCase()}`} className={`nav-link ${active === name.toLowerCase() ? "active" : ""}`} aria-current={active === name.toLowerCase() ? "location" : undefined}>{name}</a>)}</nav>
      <div className="header-actions"><Button variant="outline" asChild><a href={resume.url} target="_blank" rel="noopener noreferrer" aria-label="Open Yash Varpe’s resume"><Download size={14} />Resume</a></Button><Button className="mobile-toggle" variant="ghost" size="icon" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button></div>
    </div>{menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(name => <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{name}</a>)}</nav>}</header>
    <main>
      <section id="home" className="hero"><div className="container-wide hero-grid">
        <div className="reveal"><div className="availability"><span className="status-dot" />Open to Software Engineering Internships</div>
          <h1>Hi, I’m <span>Yash Varpe.</span></h1>
          <p className="hero-role">Computer Engineering Student <span className="text-primary">|</span> Full-Stack Developer</p>
          <p className="hero-description">Computer Engineering undergraduate passionate about building full-stack web applications and secure software solutions. Experienced in Python, FastAPI, React.js, Node.js and modern database technologies.</p>
          <div className="hero-buttons"><Button asChild><a href="#projects">View Projects <ArrowRight /></a></Button><Button variant="outline" asChild><a href="#contact"><Mail />Contact Me</a></Button></div>
          <div className="hero-meta"><span><MapPin size={13} />Pune, India</span><a href="https://linkedin.com/in/yash-varpe96" target="_blank" rel="noopener noreferrer"><Linkedin size={13} />LinkedIn <ArrowUpRight size={12} /></a><a href="https://github.com/Yash-0120" target="_blank" rel="noopener noreferrer"><Github size={13} />GitHub <ArrowUpRight size={12} /></a></div>
        </div>
        <div className="profile-area reveal"><div className="profile-frame"><img className="profile-photo" src={profile.url} alt="Yash Varpe’s profile portrait" width={720} height={1104} fetchPriority="high" loading="eager" /></div><div className="profile-note"><div className="icon-box"><Code2 size={21} /></div><div><strong>Learning. Building. Growing.</strong><p>Turning ideas into practical solutions.</p></div></div></div>
      </div></section>
      <section id="about" className="section"><div className="container-wide about-grid"><SectionHeading eyebrow="A little about me" title="Building Practical Solutions Through Code." /><div><p className="about-copy">I am a Computer Engineering undergraduate at Dr. D. Y. Patil Institute of Technology, Pimpri, Pune. I enjoy developing full-stack applications, designing REST APIs and exploring technologies that solve real-world problems. My interests include software development, artificial intelligence, machine learning and database management.</p><div className="about-interests">{["Software Development", "Artificial Intelligence", "Machine Learning", "Database Management"].map(item => <span className="tag" key={item}>{item}</span>)}</div></div></div></section>
      <section id="skills" className="section section-tinted"><div className="container-wide"><div className="section-top"><SectionHeading eyebrow="My toolkit" title="Technical Skills" description="The technologies and skills I bring to every build." /><span className="section-index">08 SKILL CATEGORIES</span></div><div className="skills-grid">{skills.map(({ title, icon: Icon, items }) => <article className="skill-card" key={title}><div className="icon-box"><Icon size={20} /></div><h3>{title}</h3><div className="skill-items">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div></div></section>
      <section id="projects" className="section"><div className="container-wide"><div className="section-top"><SectionHeading eyebrow="Selected work" title="Ideas Into Applications" description="Exploring privacy, security and everyday problems through code." /><span className="section-index">03 FEATURED PROJECTS</span></div><div className="projects-grid">{projects.map(({ title, subtitle, icon: Icon, technologies, description, features, progress }, i) => <article className="project-card" key={title}><div className="project-visual"><span className="project-number">PROJECT / 0{i + 1}</span>{progress && <span className="project-status"><span className="status-dot" />In Progress</span>}<Icon /></div><div className="project-body"><h3>{title}</h3><p className="project-subtitle">{subtitle}</p><p className="project-description">{description}</p><div className="project-tags">{technologies.map(tech => <span className="tag" key={tech}>{tech}</span>)}</div><ul className="feature-list">{features.map(feature => <li key={feature}><Check size={13} />{feature}</li>)}</ul></div></article>)}</div></div></section>
      <section id="education" className="section section-tinted"><div className="container-wide education-layout"><SectionHeading eyebrow="Academic journey" title="Education" description="A strong foundation. A curiosity to keep learning." /><div className="education-detail"><div className="icon-box"><GraduationCap size={26} /></div><div><h3>Bachelor of Engineering<br />in Computer Engineering</h3><p>Dr. D. Y. Patil Institute of Technology, Pimpri</p><div className="education-meta"><span><CalendarDays size={14} />2024 – June 2028 (Expected)</span><span className="tag">CGPA: 8.5 / 10</span></div></div></div></div></section>
      <section id="certifications" className="section"><div className="container-wide"><div className="section-top"><SectionHeading eyebrow="Continuous learning" title="Certifications & Badges" description="Expanding my knowledge, one milestone at a time." /></div><div className="certifications-grid">{certifications.map(({ title, organization, icon: Icon }) => <article className="cert-card" key={title}><div className="icon-box"><Icon size={21} /></div><h3>{title}</h3><p>{organization}</p></article>)}</div></div></section>
      <section id="contact" className="section contact-section"><div className="container-wide contact-layout"><div><SectionHeading eyebrow="Get in touch" title="Let’s Connect." description="I'm interested in software engineering opportunities, collaborative projects and continuous learning." /><div className="contact-cta"><Button asChild><a href="mailto:yashvarpe27@gmail.com">Say Hello <ArrowUpRight /></a></Button></div></div><div className="contact-list"><div className="contact-item"><div className="icon-box"><Mail size={17} /></div><div><p>EMAIL</p><a href="mailto:yashvarpe27@gmail.com">yashvarpe27@gmail.com</a></div></div><div className="contact-item"><div className="icon-box"><Phone size={17} /></div><div><p>PHONE</p><a href="tel:+917319192006">+91 7319192006</a></div></div><div className="contact-item"><div className="icon-box"><MapPin size={17} /></div><div><p>LOCATION</p><span>Pune, India</span></div></div><div className="contact-item"><div className="icon-box"><Linkedin size={17} /></div><div><p>LINKEDIN</p><a href="https://linkedin.com/in/yash-varpe96" target="_blank" rel="noopener noreferrer">yash-varpe96 <ArrowUpRight size={12} className="inline" /></a></div></div><div className="contact-item"><div className="icon-box"><Github size={17} /></div><div><p>GITHUB</p><a href="https://github.com/Yash-0120" target="_blank" rel="noopener noreferrer">Yash-0120 <ArrowUpRight size={12} className="inline" /></a></div></div></div></div></section>
    </main>
    <footer className="footer"><div className="container-wide footer-inner"><Brand /><p>© 2026 Yash Varpe. All rights reserved.</p><Button asChild variant="ghost" size="icon"><a href="#home" aria-label="Back to top" title="Back to top"><ArrowRight className="-rotate-90" /></a></Button></div></footer>
  </>;
}
