import PageHero from '../components/PageHero';
import ArticleContent from '../components/ArticleContent';
import Blog from '../components/Blog';
import CtaBanner from '../components/CtaBanner';
import { blogCta, morePosts, posts } from '../data/blog';
import NotFoundPage from './NotFoundPage';

/* Blog article (/blog/<slug>) – content from data/blog.jsx */
export default function BlogPostPage({ slug }) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFoundPage />;
  return (
    <>
      <PageHero data={post.hero} compact />
      <ArticleContent post={post} />
      <Blog head={morePosts} exclude={slug} id="more-posts" />
      <CtaBanner data={blogCta} />
    </>
  );
}
