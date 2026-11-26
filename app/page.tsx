"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Intro from "./Intro";
import { Icon, MaybeLink, Portrait, Section, stagger } from "./components";
import { club, departments, featuredEvent, links, mentor, objectives, planningNotes, roadmap, roadmapInfo, team, vision } from "./content";

// Shared length for the title typing, the SBG logo rise and the BVRIT logo video so they start and end together.
const ANIMATION_SECONDS = 3;
const HERO_TITLE = "AWS Student Builder Group BVRIT";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#team", label: "Our Team" },
  { href: "#mentor", label: "Mentor" },
  { href: "#events", label: "Events" },
  { href: "#join", label: "Join Us" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const bvritVideo = useRef<HTMLVideoElement>(null);
  const [introDone, setIntroDone] = useState(false);
  const [started, setStarted] = useState(false);
  const [typed, setTyped] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [openSteps, setOpenSteps] = useState<number[]>([]);
  const [notesOpen, setNotesOpen] = useState(false);
  const allStepsOpen = openSteps.length === roadmap.length;
  const toggleStep = (index: number) => setOpenSteps((open) => open.includes(index) ? open.filter((i) => i !== index) : [...open, index]);

  // On refresh, a cached video can finish loading before hydration attaches onLoadedData, so check readyState directly.
  // The timeout keeps the hero from staying blank if the video never loads.
  useEffect(() => {
    if ((bvritVideo.current?.readyState ?? 0) >= 2) setLoaded(true);
    const fallback = window.setTimeout(() => setLoaded(true), 3000);
    return () => window.clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (started || !loaded || !introDone) return;
    const video = bvritVideo.current;
    if (video) {
      video.currentTime = 0;
      if (Number.isFinite(video.duration)) video.playbackRate = video.duration / ANIMATION_SECONDS;
      void video.play().catch(() => undefined);
    }
    setStarted(true);
  }, [loaded, started, introDone]);

  // Terminal-style typing of the hero title, timed to finish with the logo videos.
  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTyped(HERO_TITLE.length); return; }
    const timer = window.setInterval(() => {
      setTyped((count) => {
        if (count >= HERO_TITLE.length) { window.clearInterval(timer); return count; }
        return count + 1;
      });
    }, (ANIMATION_SECONDS * 1000) / HERO_TITLE.length);
    return () => window.clearInterval(timer);
  }, [started]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  const tickerItems = [club.tagline, "AWS", "Student Builder Group", "BVRIT", ...objectives.map((objective) => objective.title)];

  return (
    <main className="gutter">
      <Intro onDone={() => setIntroDone(true)} />
      <div className={introDone ? "sheet is-ready" : "sheet"} style={{ "--anim-duration": `${ANIMATION_SECONDS}s` } as React.CSSProperties}>
        <header className="site-nav">
          <a className="brand" href="#home" aria-label="AWS Student Builder Group BVRIT – home"><span className="brand-mark"><Image src="/sbg-chip.png" alt="" width={679} height={666} priority sizes="40px" /></span></a>
          <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-controls="main-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            <span /><span /><span />
          </button>
          <nav id="main-nav" className={menuOpen ? "mobile-menu-open" : ""} aria-label="Main navigation">
            {navItems.map((item, index) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}><span className="nav-num" aria-hidden="true">{pad(index)}</span>{item.label}</a>)}
          </nav>
        </header>

        {/* Hero */}
        <div id="home" className="hero">
          <div className="hero-copy">
            <p className="prompt" aria-hidden="true"><b>~/bvrit</b> $ whoami</p>
            <h1 className="hero-title">
              <span className="sr-only">{HERO_TITLE}</span>
              <span aria-hidden="true">{HERO_TITLE.slice(0, typed)}</span>
              <span className="cursor" aria-hidden="true" />
              <span className="ghost" aria-hidden="true">{HERO_TITLE.slice(typed)}</span>
            </h1>
            <div className="hero-tagline">
              <div>
                <p>{club.tagline}</p>
                <a className="hero-cta" href="#join">Join the community ↓</a>
              </div>
            </div>
          </div>
          <div className="logo-stage" aria-label="AWS SBG BVRIT and BVRIT logos">
            <div className={started ? "sbg-logo is-visible" : "sbg-logo"}>
              <Image src="/sbg-chip.png" alt="AWS Student Builder Group logo" width={679} height={666} priority sizes="(max-width: 720px) 25vw, 8rem" />
            </div>
            <span className="logo-cross" aria-hidden="true">×</span>
            <video className="logo-video" muted preload="auto" playsInline onLoadedData={() => setLoaded(true)} onError={() => setLoaded(true)} ref={bvritVideo}><source src="/bvrit-logo.webm" type="video/webm" /><source src="/bvrit-logo-black.mp4" type="video/mp4" /></video>
          </div>
        </div>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((copy) => tickerItems.map((item) => <span key={`${copy}-${item}`}>{item}<i>✦</i></span>))}
          </div>
        </div>

        {/* About + objectives */}
        <Section id="about" className="block" labelledBy="about-title">
          <div className="about-layout">
            <div className="about-side reveal-item">
              <p className="kicker">WHO WE ARE</p>
              <h2 id="about-title" className="about-title">About <em>us.</em></h2>
            </div>
            <div className="term-card reveal-item" style={stagger(1)}>
              <div className="term-bar" aria-hidden="true"><i /><i /><i /><span>about.md</span></div>
              <div className="term-body">
                {club.about.map((paragraph) => <p className="home-copy" key={paragraph}>{paragraph}</p>)}
                <p className="paper-sign">— {club.tagline}</p>
              </div>
            </div>
          </div>
        </Section>

        <Section id="objectives" className="block" labelledBy="objectives-title">
          <div className="section-head reveal-item">
            <div><p className="kicker">WHAT WE DO</p><h2 id="objectives-title">Objectives</h2></div>
            <span className="section-count">04 focus areas</span>
          </div>
          <div className="objective-grid">
            {objectives.map((objective, index) => (
              <article className="objective-card reveal-item" style={stagger(index + 1)} key={objective.title}>
                <div className="objective-top"><Icon name={objective.icon} /><span>{pad(index + 1)}</span></div>
                <h3>{objective.title}</h3>
                <p>{objective.description}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* Vision */}
        <Section id="vision" className="vision-section" labelledBy="vision-title">
          <div className="vision-inner">
            <p className="kicker reveal-item" id="vision-title">OUR VISION</p>
            <blockquote className="reveal-item" style={stagger(1)}><p>{vision}</p></blockquote>
          </div>
        </Section>

        {/* Core team */}
        <Section id="team" className="block" labelledBy="team-title">
          <div className="section-head reveal-item">
            <div><p className="kicker">THE PEOPLE BEHIND THE BUILDS</p><h2 id="team-title">Core Team</h2></div>
            <span className="section-count">{pad(team.length)} members</span>
          </div>
          <ul className="team-grid" role="list">
            {team.map((member, index) => (
              <li className={member.featured ? "team-card is-featured reveal-item" : "team-card reveal-item"} style={stagger(index + 1)} key={member.name}>
                <Portrait name={member.name} photo={member.photo} size="12rem" />
                <div className="team-meta">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* Faculty mentor */}
        <Section id="mentor" className="block mentor-section" labelledBy="mentor-title">
          <div className="section-head reveal-item">
            <div><p className="kicker">GUIDED BY</p><h2 id="mentor-title">Faculty Mentor</h2></div>
          </div>
          <div className="mentor-layout reveal-item" style={stagger(1)}>
            <div className="mentor-portrait"><Portrait name={mentor.name} photo={mentor.photo} size="16rem" /></div>
            <div className="mentor-copy">
              <p className="kicker">FACULTY MENTOR</p>
              <h3 className="mentor-name">{mentor.name}</h3>
              <p className="mentor-role">{mentor.role}</p>
              <p className="mentor-dept">{mentor.department}</p>
              <p className="mentor-quote">“{mentor.description}”</p>
            </div>
          </div>
        </Section>

        {/* Events */}
        <Section id="events" className="block" labelledBy="events-title">
          <div className="section-head reveal-item">
            <div><p className="kicker">WHAT&apos;S NEXT</p><h2 id="events-title">Upcoming Events</h2></div>
            <span className="section-count">{featuredEvent.when}</span>
          </div>

          <article className="event-feature reveal-item" style={stagger(1)} aria-labelledby="event-title">
            <div className="event-hero">
              <div className="event-badges">
                <span className="badge badge-featured">Featured event</span>
                {featuredEvent.statuses.map((status) => <span className="badge" key={status}>{status}</span>)}
              </div>
              <h3 id="event-title">{featuredEvent.title}</h3>
              <p className="event-theme">{featuredEvent.theme}</p>
            </div>
            <div className="event-tabs" role="tablist" aria-label="Event information">
              {["Details", ...featuredEvent.days.map((day) => day.label)].map((label, index) => (
                <button key={label} type="button" role="tab" id={`event-tab-${index}`} aria-selected={activeTab === index} aria-controls={index === 0 ? "event-details-panel" : `day-panel-${index - 1}`} onClick={() => setActiveTab(index)}>
                  {label}
                </button>
              ))}
            </div>
            <div id="event-details-panel" role="tabpanel" aria-labelledby="event-tab-0" className={`event-details-panel${activeTab === 0 ? "" : " is-inactive"}`}>
              <dl className="event-details">
                {featuredEvent.details.map((detail) => (
                  <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>
                ))}
              </dl>
              <p className="event-note">Exact dates and venue have not been finalised yet. They will be announced here and on our social channels.</p>
            </div>
          </article>

          <div className="day-grid">
            {featuredEvent.days.map((day, index) => (
              <section id={`day-panel-${index}`} role="tabpanel" aria-labelledby={`day-${index}`} className={`day-card reveal-item${activeTab === index + 1 ? "" : " is-inactive"}`} style={stagger(index + 2)} key={day.label}>
                <p className="day-label">{day.label}</p>
                <h3 id={`day-${index}`}>{day.title}</h3>
                <p className="day-theme">Theme: {day.theme}</p>
                <ol className="session-timeline">
                  {day.sessions.map((session) => <li key={session}>{session}</li>)}
                </ol>
              </section>
            ))}
          </div>
        </Section>

        {/* Roadmap */}
        <Section id="roadmap" className="block" labelledBy="roadmap-title">
          <div className="section-head reveal-item">
            <div><p className="kicker">WHERE WE&apos;RE HEADED</p><h2 id="roadmap-title">Event Roadmap</h2></div>
            <span className="badge badge-outline">All activities tentative</span>
          </div>
          <div className="roadmap-intro reveal-item">
            <p className="roadmap-plan"><b>{roadmapInfo.title}</b><span className="roadmap-year">{roadmapInfo.year}</span>
              <button type="button" className="roadmap-expand-all" aria-expanded={allStepsOpen} onClick={() => setOpenSteps(allStepsOpen ? [] : roadmap.map((_, i) => i))}>{allStepsOpen ? "Collapse all details ▴" : "Expand all details ▾"}</button>
            </p>
            <p>{roadmapInfo.summary} {roadmapInfo.note}</p>
          </div>
          <ol className="roadmap">
            {roadmap.map((step, index) => (
              <li className={`roadmap-step reveal-item${step.status === "Optional" ? " is-optional" : ""}${openSteps.includes(index) ? " is-open" : ""}`} style={stagger(index + 1)} key={step.when}>
                <button type="button" className="roadmap-toggle" aria-expanded={openSteps.includes(index)} aria-controls={`step-${index}`} onClick={() => toggleStep(index)}>
                  <span className="roadmap-dot" aria-hidden="true">{pad(index + 1)}</span>
                  <span className="roadmap-when">{step.when}</span>
                  <span className="roadmap-what">{step.activity}</span>
                  <span className="roadmap-tag">{step.status}</span>
                  <span className="roadmap-chev" aria-hidden="true"><span className="roadmap-chev-label">{openSteps.includes(index) ? "Hide details" : "View details"}</span><i>{openSteps.includes(index) ? "−" : "+"}</i></span>
                </button>
                <div id={`step-${index}`} className="roadmap-details" hidden={!openSteps.includes(index)}>
                  <p>{step.details}</p>
                  <p className="roadmap-format"><b>Format:</b> {step.format}</p>
                  <p className="roadmap-note">{step.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className={`planning-note reveal-item${notesOpen ? " is-open" : ""}`}>
            <button type="button" className="planning-toggle" aria-expanded={notesOpen} aria-controls="planning-notes" onClick={() => setNotesOpen((open) => !open)}>
              <span className="planning-icon" aria-hidden="true">i</span>
              <span className="planning-title"><small>Academic Calendar &amp; Schedule Considerations</small>Planning Note</span>
              <i aria-hidden="true">{notesOpen ? "−" : "+"}</i>
            </button>
            <ul id="planning-notes" className="planning-list" hidden={!notesOpen}>
              {planningNotes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          </div>
        </Section>

        {/* Join */}
        <Section id="join" className="block join-section" labelledBy="join-title">
          <div className="join-layout">
            <div className="join-copy reveal-item">
              <p className="kicker">JOIN US</p>
              <h2 id="join-title">Be part of something <em>bigger.</em></h2>
              <p className="join-text">Whether you&apos;re passionate about technology, organizing events, designing, marketing or creating content, there&apos;s a place for you in our community.</p>
              <div className="join-actions">
                <div>
                  <MaybeLink href={links.joinForm} className="cta">Join Our Community ↗</MaybeLink>
                  {!links.joinForm && <p className="cta-note">Recruitment form link coming soon.</p>}
                </div>
              </div>
            </div>
            <div className="join-departments reveal-item" style={stagger(2)}>
              <p className="kicker">OPEN DEPARTMENTS</p>
              <ul className="department-list" role="list">
                {departments.map((department, index) => (
                  <li key={department}><span>{pad(index + 1)}</span>{department}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <footer className="site-footer">
          <div className="footer-brand">
            <p className="footer-name">{club.name}</p>
            <p className="footer-tagline">{club.tagline}</p>
          </div>
          <nav className="footer-social" aria-label="Social media">
            <MaybeLink href={links.instagram}>Instagram ↗</MaybeLink>
            <MaybeLink href={links.linkedin}>LinkedIn ↗</MaybeLink>
            <MaybeLink href={links.github}>GitHub ↗</MaybeLink>
          </nav>
          <div className="footer-legal">
            <p>© 2026 {club.name}. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
