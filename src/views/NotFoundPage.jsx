import { company, services } from '../data/site';
import { ArrowRight, PhoneIcon } from '../components/Icons';
import { A } from '../components/common';

/* 404 page: shown for any address that isn't in src/pages.js.
   vite.config.js also builds it as 404.html / 404.shtml, which the server shows for missing addresses. */
export default function NotFoundPage() {
  return (
    <section className="page-hero notfound" id="home">
      <div className="page-hero__glow" aria-hidden="true"></div>

      <div className="container page-hero__inner notfound__inner">
        <div className="notfound__copy">
          <p className="eyebrow reveal" style={{ '--d': 0 }}>Error 404</p>
          <h1 className="page-hero__title">
            <span className="reveal-line"><span style={{ '--d': 1 }}>We Couldn&apos;t Find</span></span>
            <span className="reveal-line"><span style={{ '--d': 2 }}>That Page.</span></span>
          </h1>
          <p className="page-hero__text reveal" style={{ '--d': 3 }}>
            The link may be out of date, or the address may have a typing mistake. Head back to the homepage, or get in touch and we&apos;ll point you in the right direction.
          </p>
          <div className="btn-group notfound__actions reveal" style={{ '--d': 4 }}>
            <A href="/" className="btn btn--primary">Back to Homepage <ArrowRight /></A>
            <A href="/contact" className="btn btn--ghost">Contact Us</A>
          </div>
        </div>

        {/* 4 – house – 4 */}
        <div className="notfound__art reveal" style={{ '--d': 3 }} aria-hidden="true">
          <span>4</span>
          <svg viewBox="0 0 120 120">
            <path className="notfound__roof" d="M6 58 60 14l54 44" />
            <path className="notfound__walls" d="M22 54v56h76V54" />
            <path className="notfound__window" d="M44 62h14v14H44zM62 62h14v14H62zM44 80h14v14H44zM62 80h14v14H62z" />
          </svg>
          <span>4</span>
        </div>
      </div>

      <div className="page-hero__bottom">
        <div className="container page-hero__bottom-inner">
          <nav className="notfound__links" aria-label="Our services">
            <ul>
              {services.filter((s) => s.href).map((s) => (
                <li key={s.title}><A href={s.href}>{s.title}</A></li>
              ))}
            </ul>
          </nav>
          <a href={company.phoneHref} className="page-hero__call">
            <span className="page-hero__call-icon"><PhoneIcon /></span>
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
