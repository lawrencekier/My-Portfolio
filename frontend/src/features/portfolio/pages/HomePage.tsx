import { ArrowDown, ArrowUpRight, CircleUserRound, FolderOpen, MoveUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ActionLink } from '../../../components/ui';
import { usePageTitle } from '../../../hooks/usePageTitle';

export function HomePage() {
  usePageTitle('Portfolio');
  return (
    <div className="site-container">
      <section className="hero section-enter" aria-labelledby="hero-title">
        <div className="hero__eyebrow"><span className="status-mark" aria-hidden="true" /><span className="eyebrow">Portfolio preview</span></div>
        <h1 id="hero-title">A portfolio,<br /><span>in the making.</span></h1>
        <div className="hero__bottom">
          <p>A place for projects, experience, and ideas.<br className="desktop-break" /> Published work and profile details will appear here.</p>
          <div className="hero__actions"><ActionLink to="/projects">Explore projects</ActionLink><Link className="quiet-link" to="/#about">About this space <ArrowDown size={16} aria-hidden="true" /></Link></div>
        </div>
        <div className="hero__rule"><span>Work, with context.</span><MoveUpRight size={19} strokeWidth={1.3} aria-hidden="true" /></div>
      </section>

      <section id="work" className="content-section" aria-labelledby="work-title" tabIndex={-1}>
        <div className="section-heading"><div><p className="eyebrow">01 / Selected work</p><h2 id="work-title">Projects with a story.</h2></div><Link to="/projects" className="quiet-link">All projects <ArrowUpRight size={17} aria-hidden="true" /></Link></div>
        <div className="work-empty">
          <div className="work-empty__visual" aria-hidden="true"><div className="work-empty__frame"><FolderOpen size={44} strokeWidth={1} /><span>Selected work</span></div></div>
          <div className="work-empty__copy"><p className="eyebrow">Ready for what comes next</p><h3>No projects published yet.</h3><p>Projects will appear here once they are published. Each can tell its story through a summary, imagery, and optional case study.</p><Link to="/projects" className="quiet-link">View projects <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
        </div>
      </section>

      <section id="about" className="content-section about-section" aria-labelledby="about-title" tabIndex={-1}>
        <div><p className="eyebrow">02 / About</p><h2 id="about-title">The person<br />behind the work.</h2></div>
        <div className="profile-empty"><CircleUserRound size={28} strokeWidth={1.2} aria-hidden="true" /><h3>Introduction coming soon.</h3><p>Personal information, skills, and experience will appear after they are published.</p></div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title" tabIndex={-1}>
        <div><p className="eyebrow">03 / Contact</p><h2 id="contact-title">Good conversations<br />start somewhere.</h2><p>Contact details have not been published yet.</p></div>
        <ArrowUpRight className="contact-section__arrow" size={72} strokeWidth={0.8} aria-hidden="true" />
      </section>
    </div>
  );
}
