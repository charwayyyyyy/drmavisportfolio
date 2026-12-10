import { FormEvent, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";

const qualifications = [
  ["2026", "Doctor of Philosophy (PhD), Social Science and Education", "Swinburne University of Technology, Hawthorn, Australia."],
  ["—", "Graduate Diploma in Early Childhood Education", "RMIT University, Melbourne, Australia."],
  ["—", "Bachelor of Research (Honours) – Education", "Swinburne University of Technology, Australia."],
  ["—", "Master of Communication, Public Relations", "Deakin University, Burwood, Australia."],
  ["—", "Bachelor of Communication, Journalism", "Ghana Institute of Journalism, Ghana (now UniMAC)."],
  ["—", "Diploma of Teaching (Early Childhood – Primary School)", "Our Lady of Apostles College of Education (OLA), Ghana."],
];

const awards = [
  ["2026", "The TASA Jerzy Zubrzycki Award", "For outstanding contribution to Australian sociology and to public policy in the areas of migration and cultural pluralism."],
  ["2026", "The Ian Wallace Medal", "Nomination by thesis examiners for research impact and quality."],
  ["2022", "Victoria International Education Awards", "Research Category — Finalist. Awarded by Study Melbourne."],
  ["2021", "Top Honours Sociology Student", "Swinburne University of Technology, Melbourne, Australia. Awarded by The Australian Sociological Association (TASA)."],
];

const interests = [
  "Refugee housing and education", "Refugee resettlement and integration",
  "Housing and education policies", "Social inequality and social justice",
  "Identity, diversity and belonging", "Postcolonial theory",
  "Qualitative research", "Public relations and strategic communication",
];

const conferences = [
  ["2026", "The Australian Sociological Association (TASA) Conference", "Conference Presenter and Participant."],
  ["2025", "Australasian Housing Researchers Conference", "Presenter and Participant, Sydney, Australia."],
  ["2024", "International Symposium on Housing Precarity among Marginalised Communities", "Presenter and Participant, Sydney, Australia (February)."],
  ["2024", "AHURI National Postgraduate Symposium", "Presenter and Participant, Adelaide, Australia (February)."],
  ["2024", "Centre for Urban Transitions (CUT) HDR Research Day", "Presenter and Participant, Swinburne University of Technology (March)."],
  ["2024", "Third European Network for Housing Research (ENHR) Seminar for New Housing Researchers", "Presenter and Participant (March)."],
];

type GalleryCategory = "All" | "Portraits" | "Scholarship" | "Recognition" | "Life";

const images: { src: string; alt: string; caption: string; category: Exclude<GalleryCategory, "All"> }[] = [
  { src: "/media/hero.jpg", alt: "Professional portrait of Dr. Mavis Boamah", caption: "Editorial portrait", category: "Portraits" },
  { src: "/media/adelaide.jpg", alt: "Dr. Mavis Boamah at the University of Adelaide", caption: "Academic journey · Adelaide", category: "Scholarship" },
  { src: "/media/doctoral-work.jpg", alt: "Dr. Mavis Boamah working on her doctoral thesis", caption: "Doctoral research in progress", category: "Scholarship" },
  { src: "/media/thesis-archive.jpg", alt: "Bound doctoral thesis by Mavis Boamah", caption: "The housing–education nexus", category: "Scholarship" },
  { src: "/media/award-finalist.jpg", alt: "Dr. Mavis Boamah holding her Victoria International Education Awards finalist certificate", caption: "Victoria International Education Awards · Finalist", category: "Recognition" },
  { src: "/media/award-portrait.jpg", alt: "Dr. Mavis Boamah at the Study Melbourne awards event", caption: "A moment of recognition", category: "Portraits" },
  { src: "/media/award-colleagues.jpg", alt: "Dr. Mavis Boamah with colleagues at a Study Melbourne event", caption: "Study Melbourne · Colleagues", category: "Recognition" },
  { src: "/media/professional-network.jpg", alt: "Dr. Mavis Boamah speaking with a professional colleague", caption: "Professional exchange", category: "Scholarship" },
  { src: "/media/panel-event.jpg", alt: "Dr. Mavis Boamah participating in a professional panel event", caption: "Learning in community", category: "Scholarship" },
  { src: "/media/phd-journey.jpg", alt: "Dr. Mavis Boamah with her child during doctoral study", caption: "The doctoral journey", category: "Life" },
  { src: "/media/motherhood.jpg", alt: "Dr. Mavis Boamah beside her newborn child", caption: "Motherhood", category: "Life" },
  { src: "/media/thesis.jpg", alt: "Bound doctoral thesis by Mavis Boamah", caption: "Scholarship with purpose", category: "Scholarship" },
];

const nav = [
  ["/her-story", "Her story"],
  ["/academic-journey", "Academic"],
  ["/research", "Research"],
  ["/honours-and-awards", "Recognition"],
  ["/personal-life", "Life & legacy"],
];

type IconName = "arrow-up-right" | "arrow-up" | "arrow-left" | "arrow-right" | "plus" | "minus" | "close" | "check";

function Icon({ name, className }: { name: IconName; className?: string }) {
  const paths: Record<IconName, React.ReactNode> = {
    "arrow-up-right": <path d="M7 17 17 7M8 7h9v9" />,
    "arrow-up": <path d="M12 19V5m-7 7 7-7 7 7" />,
    "arrow-left": <path d="M19 12H5m7-7-7 7 7 7" />,
    "arrow-right": <path d="M5 12h14m-7-7 7 7-7 7" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
  };
  return (
    <svg
      className={`icon${className ? ` ${className}` : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Dr. Mavis Boamah, home">
        <span>MB</span><b>Dr. Mavis Boamah</b>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {nav.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        <NavLink className="contact-link" to="/contact">Contact <Icon name="arrow-up-right" /></NavLink>
      </nav>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu">
        <span>{open ? "Close" : "Menu"}</span><i aria-hidden="true" />
      </button>
      <div className={`mobile-menu ${open ? "open" : ""}`} id="mobile-menu" aria-hidden={!open}>
        <p>Beyond the Doctorate</p>
        <nav aria-label="Mobile navigation">
          {nav.map(([to, label], index) => <NavLink key={to} to={to}><small>0{index + 1}</small>{label}</NavLink>)}
          <NavLink to="/gallery"><small>06</small>Gallery</NavLink>
          <NavLink to="/reviews-and-tributes"><small>07</small>Reviews & tributes</NavLink>
          <NavLink to="/contact"><small>08</small>Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div><b>Dr. Mavis Boamah</b><em>A life shaped by learning, service and purpose.</em></div>
      <nav>
        <Link to="/gallery">Gallery</Link>
        <Link to="/reviews-and-tributes">Tributes</Link>
        <Link to="/contact">Contact</Link>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <Icon name="arrow-up" /></button>
      </nav>
    </footer>
  );
}

export function SiteLayout() {
  const { pathname } = useLocation();
  const dark = ["/", "/academic-journey", "/honours-and-awards", "/personal-life", "/gallery", "/reviews-and-tributes"].includes(pathname);
  useEffect(() => {
    document.documentElement.scrollTop = 0;
    let observer: IntersectionObserver | undefined;
    const frame = window.requestAnimationFrame(() => {
      const sections = pathname === "/gallery"
        ? []
        : Array.from(document.querySelectorAll<HTMLElement>("main > section"));
      sections.forEach((section, index) => {
        section.classList.add("motion-section");
        section.style.setProperty("--reveal-delay", `${Math.min(index * 35, 140)}ms`);
      });
      observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => entry.target.classList.toggle("is-visible", entry.isIntersecting));
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      sections.forEach(section => observer?.observe(section));
    });
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--reading-progress", `${max > 0 ? window.scrollY / max : 0}`);
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      observer?.disconnect();
    };
  }, [pathname]);
  return (
    <div className={dark ? "site dark" : "site light"} key={pathname}>
      <div className="reading-progress" aria-hidden="true" />
      <Header />
      <main className="page-enter"><Outlet /></main>
      <Footer />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function ArrowLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link className="arrow-link" to={to}>{children}<Icon name="arrow-up-right" className="arrow-link-icon" /></Link>;
}

function PageIntro({ eyebrow, title, deck }: { eyebrow: string; title: string; deck?: string }) {
  return <section className="page-intro"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1>{deck && <p className="deck">{deck}</p>}</section>;
}

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <Eyebrow>A life in scholarship, service & purpose</Eyebrow>
          <h1><span>Beyond the</span><span>Doctorate</span></h1>
          <p className="hero-sub">The life, scholarship & legacy of<br /><strong>Dr. Mavis Boamah</strong></p>
          <div className="gold-rule" />
          <p className="hero-deck">From Ghana to Australia, a journey shaped by resilience, education, motherhood, faith and purpose.</p>
          <ArrowLink to="/her-story">Explore her story</ArrowLink>
          <p className="roles">Academic · Educator · Researcher · Journalist · Mentor</p>
        </div>
        <figure className="hero-image">
          <img src="/media/hero.jpg" alt="Professional portrait of Dr. Mavis Boamah" />
          <figcaption>Ghana / Australia / A life of purpose</figcaption>
        </figure>
        <div className="scroll-mark">Scroll <span /></div>
      </section>
      <section className="home-story editorial-pair">
        <div><Eyebrow>01 / Her story</Eyebrow><h2>A story of becoming — shaped by curiosity, conviction and the courage to keep going.</h2></div>
        <p>Her journey crosses disciplines and continents, but remains grounded in the belief that education can create room for others.</p>
        <ArrowLink to="/her-story">Read her story</ArrowLink>
      </section>
      <section className="home-academic">
        <Eyebrow>02 / The academic journey</Eyebrow>
        <div><h2>Six qualifications.<br /><em>One continuing inquiry.</em></h2><p>A lifelong commitment to learning, from early childhood education and journalism to social science research.</p></div>
        <ArrowLink to="/academic-journey">Trace the journey</ArrowLink>
      </section>
      <section className="home-research editorial-pair">
        <div><Eyebrow>03 / Featured research</Eyebrow><h2>Navigating the housing–education nexus.</h2></div>
        <div><p>Life narratives of young Africans from refugee backgrounds in Australia.</p><small>PhD · Social Science and Education · 2026</small></div>
        <ArrowLink to="/research">Explore scholarship</ArrowLink>
      </section>
      <section className="home-legacy">
        <img src="/media/phd-journey.jpg" alt="Dr. Mavis Boamah and her child during doctoral study" />
        <div><Eyebrow>04 / Beyond the titles</Eyebrow><h2>Life and ambition do not always take turns.</h2><p>Scholar. Wife. Mother. Mentor. A life grounded in faith, family and purpose.</p><ArrowLink to="/personal-life">Discover her legacy</ArrowLink></div>
      </section>
      <section className="closing"><p>Beyond achievement is a life still unfolding.</p><ArrowLink to="/gallery">Enter the archive</ArrowLink></section>
    </>
  );
}

export function HerStoryPage() {
  const work = [["01", "Teaching", "Making knowledge accessible."], ["02", "Journalism", "Giving stories a voice."], ["03", "Research", "Asking better questions."], ["04", "Mentorship", "Helping others find their way."]];
  return (
    <>
      <section className="story-opening">
        <div><PageIntro eyebrow="Her story" title="The woman behind the achievements." /><p className="body-lead">From Ghana to Australia, Dr. Mavis Boamah’s journey is one of resilience, education, motherhood, faith and purpose. Her story is not only about the degrees earned, but the people, places and convictions that shaped the journey.</p></div>
        <figure><img src="/media/adelaide.jpg" alt="Dr. Mavis Boamah at the University of Adelaide" /><figcaption>Academic journey · Australia</figcaption></figure>
      </section>
      <section className="story-leadership">
        <div><Eyebrow>A path that made room for others</Eyebrow><h2>Leadership. Learning.<br />A wider sense of possibility.</h2></div>
        <p>As the first female SRC Secretary at the Ghana Institute of Journalism, she began a path of service and leadership that continued across teaching, journalism, research, lecturing and mentorship. Today, her work also reaches learners and aspiring professionals through iCoach on YouTube.</p>
      </section>
      <section className="work-grid"><Eyebrow>Her work, in many forms</Eyebrow><div>{work.map(([n, title, text]) => <article key={n}><small>{n}</small><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="story-quote"><blockquote>“Learning became not simply a pursuit, but a way of making possibility visible.”</blockquote><p>An editorial reflection on a journey shaped by service.</p></section>
    </>
  );
}

export function AcademicPage() {
  return (
    <>
      <PageIntro eyebrow="The academic journey" title="A foundation built over a lifetime." deck="Six qualifications. One continuing commitment to learning, inquiry and impact." />
      <section className="qualification-list">{qualifications.map(([year, title, school], i) => <article className={i === 0 ? "featured" : ""} key={title}><span>{year}</span><div><h2>{title}</h2><p>{school}</p></div></article>)}</section>
      <section className="academic-note"><p>Each field added a new lens: how stories are told, how people learn, and how institutions shape everyday life.</p></section>
      <AwardsList compact />
    </>
  );
}

function AwardsList({ compact = false }: { compact?: boolean }) {
  return <section className={`awards ${compact ? "compact" : ""}`}><Eyebrow>Honours & recognition</Eyebrow><h2>Recognition for work that matters.</h2><div>{awards.map(([year, title, text]) => <article key={title}><span>{year}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>;
}

export function HonoursPage() {
  return <><PageIntro eyebrow="Honours & recognition" title="Recognition for work that matters." deck="An archive of distinctions marking scholarship, contribution and impact." /><section className="award-spotlight"><figure><img src="/media/award-finalist.jpg" alt="Dr. Mavis Boamah with her Victoria International Education Awards finalist certificate" /><figcaption>Victoria International Education Awards · 2022</figcaption></figure><div><Eyebrow>A milestone in the archive</Eyebrow><h2>Research recognised on an international stage.</h2><p>Finalist, Research Category — awarded by Study Melbourne.</p></div></section><AwardsList /><section className="recognition-gallery"><img src="/media/award-portrait.jpg" alt="Dr. Mavis Boamah at the Study Melbourne awards event" /><img src="/media/award-colleagues.jpg" alt="Dr. Mavis Boamah with colleagues at a Study Melbourne event" /><div><span>Archive note</span><p>Recognition is held here not as decoration, but as evidence of work, community and continuing impact.</p></div></section></>;
}

export function ResearchPage() {
  const [openYear, setOpenYear] = useState("2026");
  return (
    <>
      <PageIntro eyebrow="Research" title="Scholarship with Purpose" deck="Driven by curiosity. Guided by evidence. Inspired by impact." />
      <section className="research-feature">
        <p>Research explores housing, education, refugee resettlement, social inequality, identity and belonging.</p>
        <article><Eyebrow>Doctoral research</Eyebrow><h2>Navigating the housing-education nexus: Life narratives of young Africans from refugee backgrounds in Australia</h2><small>PhD – Social Science and Education · Swinburne University of Technology, Australia · 2026</small></article>
      </section>
      <section className="research-image-story"><figure><img src="/media/doctoral-work.jpg" alt="Dr. Mavis Boamah working on her doctoral thesis" /><figcaption>Doctoral research in progress</figcaption></figure><figure><img src="/media/thesis-archive.jpg" alt="Bound doctoral thesis by Mavis Boamah" /><figcaption>The completed research · 2026</figcaption></figure><p>From sustained inquiry to a body of work designed to make lived experience visible.</p></section>
      <section className="interests"><Eyebrow>Research interests</Eyebrow><div>{interests.map((x, i) => <p key={x}><span>{String(i + 1).padStart(2, "0")}</span>{x}</p>)}</div></section>
      <section className="research-record"><Eyebrow>Research & industry experience</Eyebrow><div><article><h3>Research Assistant — Australian Research Council (ARC) DECRA Project</h3><p>Project reference: PG106969.<br />University of South Australia (now Adelaide University).</p></article><article><h3>2024 — Bring Your Bills Day Program Evaluation</h3><p>South East Community Links, Dandenong, Victoria, Australia.</p></article></div></section>
      <section className="engagement">
        <Eyebrow>Academic engagement</Eyebrow><h2>Conferences, teaching & peer review.</h2>
        <div className="conference-years">
          {["2026", "2025", "2024"].map(year => {
            const isOpen = openYear === year;
            const panelId = `conference-panel-${year}`;
            return (
              <div key={year}>
                <button
                  type="button"
                  onClick={() => setOpenYear(isOpen ? "" : year)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span>{year}</span>
                  <Icon name={isOpen ? "minus" : "plus"} className="conference-toggle-icon" />
                </button>
                <div id={panelId} className={`conference-panel ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
                  <div className="conference-panel-content">
                    {conferences.filter(x => x[0] === year).map(([, title, description]) => (
                      <article key={title}>
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="scholarship-grid">
        <div><Eyebrow>Academic teaching</Eyebrow><h3>Guest Lecturer — Advocacy and Social Justice (EDU40004)</h3><p>Swinburne University of Technology, Australia.</p></div>
        <div><Eyebrow>Peer review</Eyebrow><h3>Journal Article Reviewer</h3><p>Journal of Immigrant & Refugee Studies — Taylor & Francis.</p></div>
        <div><Eyebrow>Scholarships & bursaries</Eyebrow><p>2022–2026 — Swinburne University Postgraduate Research Award.<br />2022–2026 — AHURI Top-up Scholarship.<br />2026 — TASA Conference Postgraduate Bursary.</p></div>
      </section>
      <blockquote className="research-close">Through research, academic engagements and scholarly contributions, she continues to explore the relationship between social structures, lived experiences and opportunities for meaningful social transformation.</blockquote>
    </>
  );
}

export function PersonalLifePage() {
  return (
    <>
      <section className="life-opening">
        <div><PageIntro eyebrow="The person behind the work" title="A life beyond the titles." /><p className="body-lead">Wife. Mother. A life grounded in family, faith and the everyday moments that give achievement its meaning.</p><Eyebrow>Kweku · Ewurakua</Eyebrow><p>Her children were part of the journey through doctoral study — a reminder that life and ambition do not always take turns; sometimes they grow together.</p></div>
        <div className="life-collage"><img src="/media/phd-journey.jpg" alt="Dr. Mavis Boamah with her child during doctoral study" /><img src="/media/motherhood.jpg" alt="Dr. Mavis Boamah beside her newborn child" /></div>
      </section>
      <section className="values"><Eyebrow>Grounded in purpose</Eyebrow><div>{["Family", "Faith", "Service", "Learning"].map((x, i) => <p key={x}><span>0{i + 1}</span>{x}</p>)}</div></section>
      <section className="life-quote"><blockquote>“Sometimes life and ambition grow together.”</blockquote><ArrowLink to="/gallery">View the gallery</ArrowLink></section>
    </>
  );
}

export function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);
  const [category, setCategory] = useState<GalleryCategory>("All");
  const filteredImages = category === "All" ? images : images.filter(image => image.category === category);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (active === null) return;
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") setActive((active + 1) % filteredImages.length);
      if (e.key === "ArrowLeft") setActive((active - 1 + filteredImages.length) % filteredImages.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, filteredImages.length]);
  const selectCategory = (next: GalleryCategory) => {
    setCategory(next);
    setActive(null);
  };
  return (
    <>
      <PageIntro eyebrow="The visual archive" title="Moments, milestones & memories." deck="A curated record of academic, professional and personal chapters." />
      <section className="gallery-toolbar"><div role="group" aria-label="Filter gallery">{(["All", "Portraits", "Scholarship", "Recognition", "Life"] as GalleryCategory[]).map(item => <button className={category === item ? "active" : ""} onClick={() => selectCategory(item)} key={item}>{item}</button>)}</div><p><strong>{String(filteredImages.length).padStart(2, "0")}</strong> photographs</p></section>
      <section className="gallery-grid">
        {filteredImages.map((image, i) => (
          <button key={image.src} onClick={() => setActive(i)}>
            <span className="gallery-image-wrap">
              <img
                src={image.src}
                alt={image.alt}
                loading="eager"
                decoding="async"
                fetchPriority={i === 0 ? "high" : "auto"}
              />
              <i>View</i>
            </span>
            <span>{String(i + 1).padStart(2, "0")} / {image.caption}</span>
          </button>
        ))}
      </section>
      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer">
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close image viewer">
            Close <Icon name="close" />
          </button>
          <button
            className="lightbox-prev"
            onClick={() => setActive((active - 1 + filteredImages.length) % filteredImages.length)}
            aria-label="Previous image"
          >
            <Icon name="arrow-left" />
          </button>
          <figure>
            <img src={filteredImages[active].src} alt={filteredImages[active].alt} decoding="async" />
            <figcaption>{filteredImages[active].caption} · {active + 1} of {filteredImages.length}</figcaption>
          </figure>
          <button
            className="lightbox-next"
            onClick={() => setActive((active + 1) % filteredImages.length)}
            aria-label="Next image"
          >
            <Icon name="arrow-right" />
          </button>
        </div>
      )}
    </>
  );
}

export function ReviewsPage() {
  return (
    <>
      <PageIntro eyebrow="Words from others" title="A legacy is also what we leave in people." deck="A future collection of reflections from colleagues, students, friends, family and collaborators." />
      <section className="tributes-empty"><span>Archive in progress</span><blockquote>Stories of influence deserve to be preserved in the words of those who lived them.</blockquote><p>No tributes have been published yet. This space will remain intentionally open until contributors’ words and attributions are supplied.</p></section>
      <section className="tribute-categories">{["Colleagues", "Students", "Friends & family", "Collaborators"].map((x, i) => <p key={x}><span>0{i + 1}</span>{x}</p>)}</section>
    </>
  );
}

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "optimistic" | "unavailable">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    ["name", "email", "subject", "message"].forEach(key => { if (!String(data.get(key) || "").trim()) next[key] = "This field is required."; });
    const email = String(data.get("email") || "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus("optimistic");
    window.setTimeout(() => setStatus("unavailable"), 1100);
  };
  return (
    <>
      <PageIntro eyebrow="Get in touch" title="Continue the conversation." deck="For speaking, research, collaboration and professional enquiries." />
      <section className="contact-layout">
        <aside><Eyebrow>Contact details</Eyebrow><h2>Email address to be added.</h2><p>The enquiry form is prepared for a future email integration. Until contact details are supplied, no message will be transmitted.</p></aside>
        <form onSubmit={submit} noValidate>
          {["name", "email", "subject"].map(field => <label key={field}><span>{field}</span><input type={field === "email" ? "email" : "text"} name={field} aria-invalid={!!errors[field]} />{errors[field] && <small>{errors[field]}</small>}</label>)}
          <label><span>Message</span><textarea name="message" rows={6} aria-invalid={!!errors.message} />{errors.message && <small>{errors.message}</small>}</label>
          <button disabled={status === "optimistic"}>
            {status === "optimistic" ? <>Enquiry prepared <Icon name="check" /></> : <>Send enquiry <Icon name="arrow-up-right" /></>}
          </button>
          {status === "optimistic" && <p className="form-status optimistic" role="status">Your enquiry has been prepared locally. Checking delivery availability…</p>}
          {status === "unavailable" && <p className="form-status" role="status">Message delivery is not yet configured. Your enquiry was not sent.</p>}
        </form>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return <section className="not-found"><Eyebrow>404 / Page not found</Eyebrow><h1>This chapter is not in the archive.</h1><ArrowLink to="/">Return home</ArrowLink></section>;
}
