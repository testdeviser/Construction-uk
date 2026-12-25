import { useRef } from 'react';
import { company, services } from '../data/site';
import { ArrowRight, Ico, PhoneIcon } from './Icons';
import { Text, Toc } from './legal/LegalContent';
import { A, Img, usePage } from './common';
import { useScrollFrame } from '../hooks';

/* Body of a blog article: reading-progress bar, key points, sections, and a side column with
   the contents list and the related service. Content format: top of data/blog.jsx. */

const words = (v) => {
  if (!v) return 0;
  if (typeof v === 'string') return v.split(/\s+/).filter(Boolean).length;
  if (Array.isArray(v)) return v.reduce((n, x) => n + words(x), 0);
  return words(v.label) + words(v.list) + words(v.tip) + words(v.warning);
};
const readingMinutes = (post) =>
  Math.max(1, Math.round((words(post.intro) + words(post.keyPoints) + post.sections.reduce((n, s) => n + words(s.title) + words(s.blocks), 0)) / 200));

const Tick = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 10.5 3.2 3.2L15 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

function Block({ block }) {
  if (block.list) {
    return <ul className="art-list">{block.list.map((item, i) => <li key={i}><Tick /><span><Text value={item} /></span></li>)}</ul>;
  }
  if (block.image) return <figure className="art-figure media"><Img src={block.image} alt={block.alt} /></figure>;
  if (block.tip || block.warning) {
    return (
      <aside className={block.warning ? 'art-note art-note--warning' : 'art-note'}>
        <strong>{block.warning ? 'Stay safe' : 'Good to know'}</strong>
        <p><Text value={block.tip || block.warning} /></p>
      </aside>
    );
  }
  return <p><Text value={block} /></p>;
}

function ServiceCard({ service }) {
  const { quoteHref } = usePage();
  return (
    <div className="art-service">
      <div className="art-service__media media"><Img src={service.image} alt={service.alt} /></div>
      <div className="art-service__body">
        <span className="art-service__icon" aria-hidden="true"><Ico d={service.icon} /></span>
        <p className="art-service__title">{service.title}</p>
        <p className="art-service__text">Planning something similar? Tell us about your project.</p>
        <A href={quoteHref} className="btn btn--primary btn--block">Get a Free Quote <ArrowRight /></A>
        <A href={service.href} className="art-service__link">View this service</A>
        <a href={company.phoneHref} className="art-service__link"><PhoneIcon /> {company.phone}</a>
      </div>
    </div>
  );
}

export default function ArticleContent({ post }) {
  const bodyRef = useRef(null);
  const barRef = useRef(null);
  const service = services.find((s) => s.href === post.service);

  // Orange bar at the top of the screen: how much of the article has been read
  useScrollFrame(() => {
    if (!bodyRef.current) return;
    const r = bodyRef.current.getBoundingClientRect();
    const t = (window.innerHeight * 0.6 - r.top) / r.height;
    barRef.current?.style.setProperty('transform', `scaleX(${Math.min(1, Math.max(0, t)).toFixed(3)})`);
  });

  return (
    <section className="section article">
      <div className="art-progress" aria-hidden="true"><i ref={barRef}></i></div>
      <div className="container article__grid">
        <article className="article__body" ref={bodyRef}>
          <p className="art-meta">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
            {readingMinutes(post)} min read
          </p>
          <p className="article__intro">{post.intro}</p>

          <div className="art-key">
            <h2 className="art-key__title">Key Points</h2>
            <ul className="art-list">{post.keyPoints.map((k) => <li key={k}><Tick /><span>{k}</span></li>)}</ul>
          </div>

          {post.sections.map((s) => (
            <section className="art-sec" id={s.id} key={s.id}>
              <h2 className="art-sec__title">{s.title}</h2>
              {s.blocks.map((b, i) => <Block block={b} key={i} />)}
            </section>
          ))}
        </article>

        <aside className="article__aside">
          <Toc sections={post.sections} />
          {service && <ServiceCard service={service} />}
        </aside>
      </div>
    </section>
  );
}
