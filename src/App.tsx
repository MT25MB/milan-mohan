import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import schoolPhotoUrl from '@/assets/school-background.jpg';
import dialogueFrameUrl from '@/assets/dialogue-box-frame.png';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Github,
  Linkedin,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  achievements,
  chapters,
  dialogue,
  education,
  experience,
  featuredProjects,
  linkedinHighlights,
  profile,
  research,
  type ChapterId,
  type Repo,
} from '@/data/portfolio';

type DossierTab = 'stats' | 'experience' | 'research' | 'achievements' | 'projects';

function Portrait({ mood }: { mood: string }) {
  if (profile.portraitUrl) {
    return <img className={`portrait-image portrait-${mood}`} src={profile.portraitUrl} alt="Milan Mohan" />;
  }

  return (
    <div className={`portrait-fallback portrait-${mood}`} aria-label="Stylized portrait placeholder">
      <svg viewBox="0 0 360 480" role="img" aria-label="Stylized Milan Mohan portrait">
        <defs>
          <linearGradient id="portrait-suit" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#34205e" />
            <stop offset="0.55" stopColor="#151022" />
            <stop offset="1" stopColor="#08070d" />
          </linearGradient>
          <linearGradient id="portrait-skin" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f4c7b4" />
            <stop offset="1" stopColor="#b36d71" />
          </linearGradient>
          <filter id="portrait-glow">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <ellipse cx="180" cy="224" rx="122" ry="170" fill="#7c3aed" opacity="0.22" filter="url(#portrait-glow)" />
        <path d="M49 476c14-105 52-153 92-166h78c47 13 78 65 94 166H49Z" fill="url(#portrait-suit)" stroke="#c084fc" strokeWidth="3" />
        <path d="M145 310h70l-8 42-26 27-28-27-8-42Z" fill="url(#portrait-skin)" />
        <path d="M103 165c0-64 31-111 79-111 52 0 78 47 78 111v67c0 64-35 107-80 107-46 0-77-43-77-107v-67Z" fill="url(#portrait-skin)" stroke="#120e1c" strokeWidth="5" />
        <path d="M101 172c-13-86 26-137 85-137 62 0 83 56 76 135l-19-35-12-48c-24 27-73 42-124 35l-4 50-2 0Z" fill="#151324" stroke="#8b5cf6" strokeWidth="3" />
        <path d="M132 187c15-10 28-10 42 0M193 187c15-10 28-10 41 0" fill="none" stroke="#21142d" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="158" cy="195" rx="5" ry="8" fill="#09070e" />
        <ellipse cx="209" cy="195" rx="5" ry="8" fill="#09070e" />
        <path d="M169 246c10 8 21 8 31 0" fill="none" stroke="#672b50" strokeWidth="4" strokeLinecap="round" />
        <path d="m143 340 37 51 38-51 22 20-23 39h-74l-22-39 22-20Z" fill="#f7f2ff" />
        <path d="m180 391 32 84h-64l32-84Z" fill="#a855f7" opacity="0.85" />
        <path d="M112 359c-24 29-35 65-42 117M248 359c24 29 35 65 42 117" stroke="#6d48b7" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <span className="portrait-fallback-label">PORTRAIT SIGNAL / READY</span>
    </div>
  );
}

function App() {
  const [chapter, setChapter] = useState<ChapterId>('intro');
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedLength, setDisplayedLength] = useState(0);
  const [sfxOn, setSfxOn] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [dossierTab, setDossierTab] = useState<DossierTab>('stats');
  const audioContextRef = useRef<AudioContext | null>(null);

  const activeChapter = chapters.find((item) => item.id === chapter) ?? chapters[0];
  const activeLines = useMemo(() => dialogue.filter((line) => line.chapter === chapter), [chapter]);
  const currentLine = activeLines[lineIndex] ?? activeLines[0];
  const currentText = currentLine?.text ?? '';
  const visibleText = currentText.slice(0, displayedLength);
  const isTyping = displayedLength < currentText.length;

  useEffect(() => {
    setLineIndex(0);
  }, [chapter]);

  useEffect(() => {
    if (reduceMotion || currentText.length === 0) {
      setDisplayedLength(currentText.length);
      return;
    }

    setDisplayedLength(0);
    const interval = window.setInterval(() => {
      setDisplayedLength((length) => {
        if (length >= currentText.length) {
          window.clearInterval(interval);
          return currentText.length;
        }
        return length + 1;
      });
    }, 25);

    return () => window.clearInterval(interval);
  }, [currentLine?.id, currentText, reduceMotion]);

  useEffect(() => {
    if (!dossierOpen) return;
    document.body.classList.add('dossier-is-open');
    return () => document.body.classList.remove('dossier-is-open');
  }, [dossierOpen]);

  useEffect(() => () => {
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      void audioContextRef.current.close();
    }
  }, []);

  const playClick = useCallback((kind: 'select' | 'advance' | 'action' = 'select', force = false) => {
    if ((!sfxOn && !force) || !window.AudioContext) return;
    const context = audioContextRef.current ?? new window.AudioContext();
    audioContextRef.current = context;
    if (context.state === 'suspended') void context.resume();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const tones = { select: [440, 135], advance: [330, 590], action: [620, 880] } as const;
    const [startTone, endTone] = tones[kind];
    const duration = kind === 'select' ? 0.075 : 0.12;
    oscillator.type = kind === 'select' ? 'square' : 'triangle';
    oscillator.frequency.setValueAtTime(startTone, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(endTone, context.currentTime + duration);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(kind === 'select' ? 0.018 : 0.026, context.currentTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + duration + 0.01);
  }, [sfxOn]);

  const completeLine = useCallback(() => {
    if (!isTyping) return false;
    setDisplayedLength(currentText.length);
    playClick();
    return true;
  }, [currentText.length, isTyping, playClick]);

  const advanceDialogue = useCallback(() => {
    if (completeLine()) return;
    playClick('advance');
    if (lineIndex < activeLines.length - 1) {
      setLineIndex((index) => index + 1);
      return;
    }
    const chapterIndex = chapters.findIndex((item) => item.id === chapter);
    const nextChapter = chapters[chapterIndex + 1];
    if (nextChapter) {
      setChapter(nextChapter.id);
      setLineIndex(0);
    }
  }, [activeLines.length, chapter, completeLine, lineIndex, playClick]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && dossierOpen) {
        setDossierOpen(false);
        return;
      }
      if ((event.key === ' ' || event.key === 'Enter') && !dossierOpen) {
        const target = event.target as HTMLElement | null;
        if (target?.tagName === 'BUTTON' || target?.tagName === 'A') return;
        event.preventDefault();
        advanceDialogue();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advanceDialogue, dossierOpen]);

  const chooseChapter = (nextChapter: ChapterId) => {
    setChapter(nextChapter);
    setLineIndex(0);
    playClick();
  };

  const openDossier = (tab: DossierTab = 'stats') => {
    setDossierTab(tab);
    setDossierOpen(true);
    playClick();
  };

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    if (next) window.setTimeout(() => playClick('action', true), 0);
  };

  return (
    <main className={`app-shell ${reduceMotion ? 'motion-reduced' : ''}`}>
      <div className="school-backdrop" aria-hidden="true">
        <img className="school-photo" src={schoolPhotoUrl} alt="" />
      </div>
      <div className="scene-grid" />
      <div className="scene-vignette" />
      <div className="scene-noise" />

      <header className="hud-header">
        <div className="hud-left">
          <div className="chapter-kicker">
            <span className="hud-pulse" />
            <span>CHAPTER {activeChapter.number}</span>
          </div>
          <div className="chapter-rule"><span /><i /><b /></div>
          <div className="hud-subtitle">TIME UNKNOWN / {activeChapter.shortLabel}</div>
          <nav className="chapter-nav" aria-label="Chapter selector">
            {chapters.map((item) => (
              <button
                className={item.id === chapter ? 'chapter-button active' : 'chapter-button'}
                key={item.id}
                onClick={() => chooseChapter(item.id)}
                type="button"
              >
                <span>{item.number}</span>{item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="hud-right">
          <div className="audio-console" aria-label="Audio controls">
            <div className="audio-heading"><span className="music-note">♫</span> BGM</div>
            <div className="meter" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5, 6].map((bar) => <span className={sfxOn && bar < 5 ? 'meter-bar lit' : 'meter-bar'} key={bar} />)}
            </div>
            <div className="audio-actions">
              <button type="button" onClick={toggleSfx} className={sfxOn ? 'audio-toggle active' : 'audio-toggle'} aria-label={sfxOn ? 'Mute sound effects' : 'Enable sound effects'}>
                {sfxOn ? <Volume2 size={15} /> : <VolumeX size={15} />} SFX {sfxOn ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="scene-stage" aria-label="Visual novel scene">
        <div className="portrait-frame">
          <Portrait mood={currentLine?.mood ?? 'calm'} />
        </div>
      </section>

      <section className="dialogue-wrap">
        <img className="dialogue-frame-art" src={dialogueFrameUrl} alt="" aria-hidden="true" />
        <div className="dialogue-nameplate">
          <div className="nameplate-name">Milan Mohan</div>
          <div className="nameplate-tag">SPEAKING <span className="speaking-dot" /></div>
        </div>
        <div className="dialogue-box" onClick={advanceDialogue} role="group" aria-label="Dialogue and profile actions">
          <div className="dialogue-meta"><span>LOG / {String(lineIndex + 1).padStart(2, '0')}</span><span>{activeChapter.label}</span></div>
          <p className="dialogue-text">{visibleText}<span className={isTyping && !reduceMotion ? 'type-caret' : 'type-caret hidden'} /></p>
          <div className="dialogue-footer">
            <div className="link-pills dialogue-actions" aria-label="Profile actions">
              <span className="action-prompt"><span className="action-prompt-dot" /> SELECT A ROUTE</span>
              <a className="dialogue-action linkedin-action" href={profile.linkedinUrl} target="_blank" rel="noreferrer" onClick={(event) => { event.stopPropagation(); playClick('action'); }}>
                <span className="action-icon"><Linkedin size={16} /></span>
                <span className="action-copy"><small>PROFILE / CAREER</small><strong>OPEN LINKEDIN</strong></span>
                <span className="action-arrow"><ExternalLink size={15} /></span>
              </a>
              <a className="dialogue-action github-action" href={profile.githubUrl} target="_blank" rel="noreferrer" onClick={(event) => { event.stopPropagation(); playClick('action'); }}>
                <span className="action-icon"><Github size={16} /></span>
                <span className="action-copy"><small>CODE / PROJECTS</small><strong>OPEN GITHUB</strong></span>
                <span className="action-arrow"><ExternalLink size={15} /></span>
              </a>
              <button className="evidence-action" type="button" onClick={(event) => { event.stopPropagation(); openDossier('stats'); }}><BookOpen size={15} /> Career file</button>
            </div>
            <button className="advance-button" type="button" aria-label={isTyping ? 'Complete dialogue line' : 'Advance dialogue'} onClick={(event) => { event.stopPropagation(); advanceDialogue(); }}>
              <X size={28} />
            </button>
          </div>
        </div>
      </section>

      <div className="corner-controls">
        <button className={reduceMotion ? 'motion-toggle active' : 'motion-toggle'} type="button" onClick={() => setReduceMotion((value) => !value)}>
          <span className="toggle-dot" /> REDUCE MOTION <span className="toggle-state">{reduceMotion ? 'ON' : 'OFF'}</span>
        </button>
        <span className="build-stamp">MM / ARCHIVE 2026</span>
      </div>

      {dossierOpen && (
        <div className="dossier-backdrop" role="presentation" onMouseDown={() => setDossierOpen(false)}>
          <section className="dossier" role="dialog" aria-modal="true" aria-labelledby="dossier-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="dossier-topline"><span>// FILE 01 — SUBJECT BACKGROUND</span><button type="button" onClick={() => setDossierOpen(false)} aria-label="Close career file"><X size={21} /></button></div>
            <div className="dossier-heading">
              <div><span className="eyebrow">CAREER FILE / MILAN MOHAN</span><h2 id="dossier-title">Profile <span className="dossier-title-outline">Dossier</span></h2></div>
              <div className="dossier-classification">PERSONAL<br />RECORD</div>
            </div>
            <div className="dossier-tabs" role="tablist" aria-label="Career file sections">
              {([['stats', 'Stats', Users], ['experience', 'Experience', Briefcase], ['research', 'Research', BookOpen], ['achievements', 'Recognition', Sparkles], ['projects', 'Projects', Github]] as Array<[DossierTab, string, typeof Users]>).map(([tab, label, Icon]) => (
                <button key={tab} type="button" role="tab" aria-selected={dossierTab === tab} className={dossierTab === tab ? 'dossier-tab active' : 'dossier-tab'} onClick={() => { setDossierTab(tab); playClick(); }}>
                  <span className="dossier-tab-label"><Icon size={15} strokeWidth={2.5} />{label}</span>
                </button>
              ))}
            </div>
            <div className="dossier-panel">
              <span className="dossier-watermark" aria-hidden="true">{dossierTab.toUpperCase()}</span>
              <div className="dossier-body" role="tabpanel" key={dossierTab}>
              {dossierTab === 'stats' && <IdentityPanel openDossier={openDossier} />}
              {dossierTab === 'experience' && <ExperiencePanel />}
              {dossierTab === 'research' && <ResearchPanel />}
              {dossierTab === 'achievements' && <AchievementsPanel />}
              {dossierTab === 'projects' && <ProjectsPanel projects={featuredProjects} />}
              </div>
            </div>
            <div className="dossier-footer"><span><span className="hud-pulse" /> PROFILE LINKS / PUBLIC SOURCES</span><span>ESC TO CLOSE</span></div>
          </section>
        </div>
      )}
    </main>
  );
}

function IdentityPanel({ openDossier }: { openDossier: (tab?: DossierTab) => void }) {
  return (
    <div className="stats-panel">
      <div className="stat-strip" aria-label="LinkedIn profile highlights">{linkedinHighlights.map((item) => <div className="stat-card" key={item.label}><strong>{item.value}</strong><span>{item.label}</span><small>{item.detail}</small></div>)}</div>
      <div className="stats-detail-grid">
        <section className="focus-block" aria-labelledby="focus-heading">
          <p className="dossier-section-label" id="focus-heading"><Sparkles size={15} /> AREAS OF FOCUS</p>
          <div className="focus-list">
            {['Accessible applications', 'Compact language models', 'Medical AI fairness', 'Research and community service'].map((item, index) => <div className="focus-item" key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong><ChevronRight size={15} /></div>)}
          </div>
        </section>
        <section className="summary-block" aria-labelledby="summary-heading">
          <p className="dossier-section-label" id="summary-heading"><GraduationCap size={16} /> SUBJECT SUMMARY</p>
          <p className="summary-copy">{profile.summary} Based in {profile.location}.</p>
          <div className="education-summary"><span>EDUCATION / {education.period}</span><strong>{education.school}</strong><small>{education.status}</small></div>
          <div className="school-activities"><span>SCHOOL / LEADERSHIP</span><div>{education.activities.map((activity) => <small key={activity}>{activity}</small>)}</div></div>
          <div className="profile-links"><a href={profile.linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a><a href={profile.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a><button className="text-route" type="button" onClick={() => openDossier('experience')}>Full experience <ArrowRight size={15} /></button></div>
        </section>
      </div>
    </div>
  );
}

function ResearchPanel() {
  const [open, setOpen] = useState(false);
  return (
    <div className="research-panel">
      <div className="research-section-heading"><span className="evidence-label">PUBLICATIONS / FIRST AUTHOR</span><h3>Selected research</h3></div>
      <article className="publication-details">
        <button className="publication-trigger" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          <span><small>{research.venue} · {research.date}</small><strong>{research.title}</strong></span>
          <ChevronRight className={open ? 'publication-chevron open' : 'publication-chevron'} size={20} strokeWidth={3} />
        </button>
        <div className={open ? 'publication-content open' : 'publication-content'} aria-hidden={!open}>
          <div className="publication-content-inner">
            <p className="research-summary">{research.summary}</p>
            <div className="evidence-grid">{research.evidence.map((item) => <div className={`evidence-card ${item.tone}`} key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}</div>
            <div className="finding-list"><span className="evidence-label">KEY FINDINGS</span>{research.findings.map((finding) => <div className="finding" key={finding}><span>+</span><p>{finding}</p></div>)}</div>
            <a className="paper-link" href={research.url} target="_blank" rel="noreferrer">Read paper <ExternalLink size={14} /></a>
          </div>
        </div>
      </article>
      <div className="related-research"><span className="evidence-label">RELATED CONFERENCE WORK</span>{research.relatedWork.map((item) => <a className="related-paper" key={item.title} href={item.url} target="_blank" rel="noreferrer"><span><strong>{item.title}</strong><small>{item.venue} · {item.detail}</small></span><ExternalLink size={16} /></a>)}</div>
    </div>
  );
}

function ExperiencePanel() {
  return (
    <div className="experience-panel">
      <p className="dossier-section-label"><Briefcase size={15} /> EXPERIENCE / SERVICE</p>
      <ol className="career-timeline">
        {experience.map((item, index) => (
          <li className="timeline-entry" key={item.organization}>
            <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
            <div className="timeline-card">
              <div className="timeline-card-top"><h4>{item.role} <span>@ {item.organization}</span></h4><span className="timeline-period">{item.period}</span></div>
              <p className="timeline-location">{item.location}</p>
              <div className="timeline-highlight"><ChevronRight size={16} /><p>{item.detail}</p>{item.url && <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open details for ${item.organization}`}><ExternalLink size={14} /></a>}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function AchievementsPanel() {
  return <div className="achievements-panel"><div className="achievement-intro"><span className="evidence-label">RECOGNITION & SERVICE</span><h3>Research, leadership, and community.</h3><p>A concise record of research recognition, team leadership, technical learning, and service.</p></div><div className="achievement-list">{achievements.map((item, index) => <div className="achievement-row" key={item.title}><span className="achievement-number">{String(index + 1).padStart(2, '0')}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div><ArrowRight size={17} /></div>)}</div></div>;
}

function ProjectsPanel({ projects }: { projects: Repo[] }) {
  return (
    <div className="projects-panel">
      <div className="projects-header"><div><span className="evidence-label">SELECTED GITHUB PROJECTS</span><h3>Tools built for everyday impact.</h3></div><span className="live-badge"><span className="hud-pulse" /> {projects.length} FEATURED BUILDS</span></div>
      <div className="repo-overview">
        <div><span>FEATURED BUILDS</span><strong>{projects.length}</strong></div>
        <div><span>GITHUB PROFILE</span><strong>MT25MB</strong></div>
        <p>Compact AI, accessible desktop help, voice-first computing, and a calmer morning brief.</p>
      </div>
      <div className="project-list">{projects.map((project) => <article className="project-row project-row-featured" key={project.name}>
        <div className="project-icon"><Github size={19} /></div>
        <div className="project-copy"><strong>{project.name}</strong><p>{project.description}</p><span>{project.focus}</span><div className="project-links"><a href={project.url} target="_blank" rel="noreferrer">Open GitHub repository <ExternalLink size={13} /></a>{project.homepage && <a href={project.homepage} target="_blank" rel="noreferrer">Visit project website <ExternalLink size={13} /></a>}</div></div>
        <div className="project-arrow"><ArrowRight size={18} /></div>
      </article>)}</div>
      <a className="all-projects" href={profile.githubUrl} target="_blank" rel="noreferrer">Explore more on GitHub <ExternalLink size={14} /></a>
    </div>
  );
}

export default App;
