import PageHero from '../components/PageHero';
import Blog from '../components/Blog';
import CtaBanner from '../components/CtaBanner';
import { blogCta, blogPage } from '../data/blog';

/* Blog page (/blog) – every post in a grid; content from data/blog.jsx */
export default function BlogPage() {
  return (
    <>
      <PageHero data={blogPage.hero} compact />
      <Blog head={blogPage.list} id="all-posts" />
      <CtaBanner data={blogCta} />
    </>
  );
}
