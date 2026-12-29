import { useEffect, useState } from 'react';
import { about, company } from '../data/site';
import { ArrowRight, PhoneIcon } from './Icons';
import { A, Img, Reveal, cx } from './common';
import { prefersReducedMotion } from '../hooks';

const FACT_TIME = 6000;

/* Big number + short text; changes by itself, pauses on hover or keyboard focus */
function Facts() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const { facts } = about;

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setTimeout(() => setCurrent((c) => (c + 1) % facts.length), FACT_TIME);
    return () => clearTimeout(t);
  }, [current, paused, facts.length]);

  return (
    <div
      className="abt__facts"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="abt__slides">
        {facts.map((f, i) => (
          <div className={cx('abt__fact', i === current && 'is-active')} key={f.label} inert={i !== current}>
            <p className="abt__figure"><b>{f.number}</b> <span>{f.label}</span></p>
            <p className="abt__note">{f.text}</p>
          </div>
        ))}
      </div>
      <div className="abt__foot">
        <a href="#contact" className="btn btn--primary">Get a Free Quote <ArrowRight /></a>
        <div className="abt__dots">
          {facts.map((f, i) => (
            <button
              type="button"
              key={f.label}
              className={cx('abt__dot', i === current && 'is-active')}
              aria-label={`Show: ${f.number} ${f.label}`}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => setCurrent(i)}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section className="section abt" id="about">
      <div className="container">
        <div className="abt__head">
          <div>
            <Reveal as="p" className="eyebrow" d={0}>Your Home. Our Commitment.</Reveal>
            <Reveal as="h2" className="h2" d={1}>Building Better Spaces <span className="abt__line">for Better <em className="hl">Living</em></span></Reveal>
          </div>
          <ul className="abt__marks">
            {about.highlights.map((h, i) => (
              <Reveal as="li" className="abt__mark" d={i + 1} key={h.label}>
                <span className="abt__seal"><svg viewBox="0 0 24 24" aria-hidden="true">{h.svg}</svg></span>
                {h.label}
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="abt__body">
          <div className="abt__main">
            <Reveal as="p" d={1}>Your home deserves care, attention and quality workmanship. Whether you're planning a complete property transformation or making improvements to an individual room, we're here to help bring your vision to life.</Reveal>
            <Reveal as="p" d={2}>From structural rebuilds and interior renovations to outdoor improvements and general repairs, our range of services helps you create a home that is functional, comfortable and built around your lifestyle.</Reveal>

            <Reveal className="abt__actions" d={3}>
              <A href="/about" className="btn btn--primary">More About Us <ArrowRight /></A>
              <a href={company.phoneHref} className="abt__call">
                <span className="abt__photo">
                  <span className="media"><Img src={about.image} alt="" /></span>
                  <i><PhoneIcon /></i>
                </span>
                <span><small>Prefer to Talk?</small><b>{company.phone}</b></span>
              </a>
            </Reveal>
          </div>
          <Reveal className="abt__side" d={2}><Facts /></Reveal>
        </div>
      </div>
    </section>
  );
}
