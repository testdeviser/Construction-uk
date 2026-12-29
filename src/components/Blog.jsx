import { blog, posts } from '../data/blog';
import { ArrowRight } from './Icons';
import { A, Img, Reveal, Title, cx } from './common';

/* Compact homepage section: three equal cards, a clear photo with a white title panel over its lower edge */
function BlogHome({ head, list, id }) {
  return (
    <section className="section blog blog--home" id={id}>
      <div className="container">
        <div className="bhome__head">
          <Reveal as="p" className="eyebrow" d={0}>{head.eyebrow}</Reveal>
          <Reveal as="h2" className="h2" d={1}><Title text={head.title} accent={head.accent} /></Reveal>
          <Reveal as="p" className="section-head__text" d={2}>{head.text}</Reveal>
        </div>

        <div className="bhome__list">
          {list.map((p, i) => (
            <Reveal as="article" className="bpost" d={i} key={p.slug}>
              <div className="bpost__media media" data-label={`${p.title} image`}>
                <Img src={p.card.image} alt={p.card.alt} />
              </div>
              <div className="bpost__body">
                <span className="bpost__tag">{p.category}</span>
                <h3 className="bpost__title">{p.title}</h3>
                <A href={`/blog/${p.slug}`} className="bpost__link">
                  Read Article <span className="bpost__go"><ArrowRight /></span><span className="sr-only">: {p.title}</span>
                </A>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="bhome__more" d={2}><A href="/blog" className="btn btn--primary">View All Articles <ArrowRight /></A></Reveal>
      </div>
    </section>
  );
}

/* Blog post cards (data/blog.jsx), on the same photo cards as the services.
   Homepage: newest three (`limit`) in the compact layout above. Blog page: all posts.
   Article pages: the other posts (`exclude` = this post's slug). */
export default function Blog({ head = blog, exclude, limit, id = 'blog' }) {
  const list = posts.filter((p) => p.slug !== exclude).slice(0, limit);
  if (limit) return <BlogHome head={head} list={list} id={id} />;
  return (
    <section className="section blog" id={id}>
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <Reveal as="p" className="eyebrow" d={0}>{head.eyebrow}</Reveal>
            <Reveal as="h2" className="h2" d={1}><Title text={head.title} accent={head.accent} /></Reveal>
          </div>
          <Reveal as="p" className="section-head__text" d={2}>{head.text}</Reveal>
        </div>

        <div className={cx('svc-cards__grid', list.length === 2 && 'svc-cards__grid--two')}>
          {list.map((p, i) => (
            <Reveal as="article" className="scard blog-card" d={i} key={p.slug}>
              <div className="scard__media media" data-label={`${p.title} image`}>
                <Img src={p.card.image} alt={p.card.alt} />
                <span className="scard__num">{p.category}</span>
              </div>
              <div className="scard__body">
                <h3 className="scard__title">{p.title}</h3>
                <p className="scard__text">{p.card.text}</p>
                <A href={`/blog/${p.slug}`} className="scard__link">
                  Read Article <span className="scard__go"><ArrowRight /></span>
                  <span className="sr-only">: {p.title}</span>
                </A>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
