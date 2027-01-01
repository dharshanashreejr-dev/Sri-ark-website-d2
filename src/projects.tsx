import {useState,useEffect,useRef,CSSProperties} from 'react';
import {Link} from 'react-router-dom';
import {projects,sectors,wa} from './data';
import {PageFooter,Pic,Reveal} from './ui';
import './projects.css';

type Project = [string, string, string];

const SECTOR_IMG: Record<string, string> = {
  'Agri-Logistics': 'silo',
  Industrial: 'warehouse',
  Residential: 'housing',
  Commercial: 'office',
};

const SECTOR_TONE: Record<string, string> = {
  'Agri-Logistics': '#E07A2F',
  Industrial: '#D46A1E',
  Residential: '#C45A12',
  Commercial: '#B84F0E',
};

const CAPABILITIES = ['MEP design', 'Revit BIM coordination', 'Clash detection', 'BOQ & approvals', 'Construction support'];

const V = (o: Record<string, string | number>) => o as CSSProperties;

export function Projects() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(projects[0][0]);
  const listRef = useRef<HTMLDivElement>(null);

  const list = projects.filter(p => filter === 'All' || p[1] === filter) as Project[];
  const selected = (list.find(p => p[0] === active) ?? list[0]) as Project;
  const selectedIndex = projects.findIndex(p => p[0] === selected[0]);
  const tone = SECTOR_TONE[selected[1]] ?? '#E07A2F';

  useEffect(() => {
    if (list.length && !list.some(p => p[0] === active)) {
      setActive(list[0][0]);
    }
  }, [filter, list, active]);

  const move = (dir: number) => {
    const i = list.findIndex(p => p[0] === selected[0]);
    if (i < 0) return;
    setActive(list[(i + dir + list.length) % list.length][0]);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') move(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="px">
      {/* Hero */}
      <header className="px-hero">
        <div className="px-hero-bg" aria-hidden />
        <div className="px-hero-inner">
          <Reveal>
            <span className="px-eyebrow">PROJECT INDEX · 01 — {String(projects.length).padStart(2, '0')}</span>
            <h1>
              Built across
              <br />
              <em>four sectors.</em>
            </h1>
            <p>
              Sample work spanning agri-logistics, industrial, residential and commercial.
              Filter by sector, then explore each brief.
            </p>
          </Reveal>
          <div className="px-hero-stats">
            <div>
              <b>{projects.length}</b>
              <span>Sample projects</span>
            </div>
            <div>
              <b>04</b>
              <span>Sectors</span>
            </div>
            <div>
              <b>66 kV</b>
              <span>Up to substation design</span>
            </div>
          </div>
        </div>
      </header>

      {/* Filters */}
      <div className="px-bar">
        <div className="px-filters" role="tablist" aria-label="Filter by sector">
          {['All', ...sectors.map(s => s[0])].map((name, i) => (
            <button
              key={name}
              role="tab"
              aria-selected={filter === name}
              className={filter === name ? 'on' : ''}
              onClick={() => {
                setFilter(name);
                const next = projects.filter(p => name === 'All' || p[1] === name);
                if (next.length) setActive(next[0][0]);
              }}
            >
              <small>{String(i + 1).padStart(2, '0')}</small>
              {name}
            </button>
          ))}
        </div>
        <p className="px-count">
          Showing <strong>{list.length}</strong> of {projects.length}
        </p>
      </div>

      {/* Main viewer */}
      <section className="px-viewer">
        {/* Index list */}
        <nav className="px-index" aria-label="Project list" ref={listRef}>
          <div className="px-index-head">
            <span>INDEX</span>
            <b>{String(list.length).padStart(2, '0')} ENTRIES</b>
          </div>
          <ul>
            {list.map(([name, sector], idx) => {
              const globalIdx = projects.findIndex(p => p[0] === name);
              const isActive = selected[0] === name;
              return (
                <li key={name}>
                  <button
                    className={isActive ? 'active' : ''}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setActive(name)}
                    style={isActive ? V({'--tone': SECTOR_TONE[sector]}) : undefined}
                  >
                    <span className="px-num">{String(globalIdx + 1).padStart(2, '0')}</span>
                    <span className="px-name">{name}</span>
                    <span className="px-sec">{sector}</span>
                    <span className="px-arrow" aria-hidden>↗</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="px-index-hint">Select a project · Use ← → keys</p>
        </nav>

        {/* Focus panel */}
        <article
          className="px-focus"
          key={selected[0]}
          style={V({'--tone': tone})}
        >
          <div className="px-focus-media">
            <Pic name={SECTOR_IMG[selected[1]] ?? 'office'} alt={`${selected[1]} project`} />
            <div className="px-focus-wash" />
            <div className="px-focus-meta">
              <span className="px-focus-num">
                {String(selectedIndex + 1).padStart(2, '0')}
                <i> / </i>
                {String(projects.length).padStart(2, '0')}
              </span>
              <span className="px-focus-sector">{selected[1].toUpperCase()}</span>
            </div>
            <h2>{selected[0]}</h2>
          </div>

          <div className="px-focus-body">
            <div className="px-block">
              <span className="px-label">PROJECT CONTEXT</span>
              <p>{selected[2]}</p>
            </div>

            <div className="px-block">
              <span className="px-label">ENGINEERING SCOPE</span>
              <ul className="px-caps">
                {CAPABILITIES.map(c => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="px-block px-controls">
              <span className="px-label">NAVIGATE</span>
              <div className="px-nav-btns">
                <button type="button" onClick={() => move(-1)} aria-label="Previous project">
                  ← Prev
                </button>
                <button type="button" onClick={() => move(1)} aria-label="Next project">
                  Next →
                </button>
              </div>
            </div>

            <Link to="/contact#project-inquiry" className="px-cta">
              Discuss a similar project <span>↗</span>
            </Link>
          </div>
        </article>
      </section>

      {/* Sector overview cards */}
      <section className="px-sectors">
        <div className="px-sectors-head">
          <span className="px-eyebrow">BY SECTOR</span>
          <h2>
            Four environments.
            <br />
            <em>One coordinated team.</em>
          </h2>
        </div>
        <div className="px-sector-grid">
          {sectors.map(([name, trades, blurb], i) => (
            <button
              key={name}
              className={`px-sector-card ${filter === name ? 'on' : ''}`}
              onClick={() => {
                setFilter(name);
                const next = projects.filter(p => p[1] === name);
                if (next.length) setActive(next[0][0]);
                listRef.current?.scrollIntoView({behavior: 'smooth', block: 'start'});
              }}
              style={V({'--tone': SECTOR_TONE[name]})}
            >
              <span className="px-sector-idx">0{i + 1}</span>
              <h3>{name}</h3>
              <p className="px-trades">{trades}</p>
              <p className="px-blurb">{blurb}</p>
              <span className="px-sector-count">
                {projects.filter(p => p[1] === name).length} projects
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Outro CTA */}
      <section className="px-outro">
        <div className="px-outro-inner">
          <span className="px-eyebrow">NEXT BRIEF</span>
          <h2>
            Planning something
            <br />
            <em>similar?</em>
          </h2>
          <p>
            Tell us the sector, site and programme. We’ll map the right engineering scope
            and send a clear next step.
          </p>
          <div className="px-outro-actions">
            <Link to="/contact#project-inquiry" className="px-btn primary">
              Discuss your project <span>↗</span>
            </Link>
            <a href={wa} target="_blank" rel="noreferrer" className="px-btn ghost">
              WhatsApp us
            </a>
          </div>
        </div>
      </section>

      <PageFooter page="Projects" note="Sample projects · MEP · Revit BIM · Substations up to 66 kV" />
    </div>
  );
}
