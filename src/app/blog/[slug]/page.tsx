import Link from 'next/link';
import type { Metadata } from 'next';
import { getBlogBySlug, getAllBlogs } from '../data/blogMetadata';
import { formatDate } from '../data/formatDate';
import GameDemo from '../components/GameDemo';
import BlogContent from '../components/BlogContent';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { Chrome, Footer } from '../../portfolio/home/Chrome';
import h from '../../portfolio/home/home.module.css';
import b from '../blog.module.css';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all blog posts
export async function generateStaticParams() {
  const blogs = getAllBlogs();
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

// Link previews (LinkedIn, Slack, etc.) show the post, not the site default.
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return { title: 'Post not found' };
  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      type: 'article',
      publishedTime: blog.date,
      authors: ['Sara Hern-Car'],
      tags: blog.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  return (
    <div className={`${h.page} ${b.wrap}`}>
      <Chrome onHome={false} />
      <div className={h.main}>
        {!blog ? (
          <section className={b.notFound}>
            <h1 className={b.postH1}>
              Post not <em>found</em>
            </h1>
            <p>The article you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/blog" className={h.pill}>All posts</Link>
          </section>
        ) : (
          <>
            <header className={b.postHead}>
              <nav aria-label="Breadcrumb">
                <ol className={b.crumbs}>
                  <li><Link href="/">Home</Link></li>
                  <li><Link href="/blog">Blog</Link></li>
                </ol>
              </nav>
              <p className={b.postKicker}>
                <time dateTime={blog.date}>{formatDate(blog.date)}</time> &middot; {blog.readTime}
              </p>
              <h1 className={b.postH1}>{blog.title}</h1>
              <p className={b.postDek}>{blog.excerpt}</p>
              <ul className={b.tags} aria-label="Tags">
                {blog.tags.map((tag) => (
                  <li key={tag} className={b.tag}>{tag}</li>
                ))}
              </ul>
            </header>

            {blog.hasDemo && <GameDemo />}

            <div className={b.sheet}>
              <BlogContent content={blog.content} widgets={blog.hasWidgets ? blog.widgets : undefined} />
            </div>

            <section className={b.after}>
              <h2 className={b.afterTitle}>
                Thanks for <em>reading</em>
              </h2>
              <div className={h.pills}>
                <Link href="/blog" className={h.pill}>All posts</Link>
                <Link href="/" className={h.pill}>Portfolio</Link>
              </div>
            </section>

            <ScrollToTopButton />
          </>
        )}
        <Footer />
      </div>
    </div>
  );
}
