import Link from 'next/link';
import { getAllBlogs } from './data/blogMetadata';
import { Chrome, Footer } from '../portfolio/home/Chrome';
import h from '../portfolio/home/home.module.css';
import b from './blog.module.css';
import { formatDate } from './data/formatDate';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Writing on agentic AI, watsonx Orchestrate, quantum computing and building things.',
};

export default function BlogListPage() {
  const blogs = getAllBlogs();

  return (
    <div className={`${h.page} ${b.wrap}`}>
      <Chrome onHome={false} />
      <div className={h.main}>
        <header className={b.indexHead}>
          <h1 className={b.indexTitle}>
            The <em>blog</em>
          </h1>
          <p className={b.indexIntro}>
            Technical write-ups, project post-mortems, and things I&apos;m figuring out, mostly about AI agents,
            IBM watsonx, and theory of computation.
          </p>
        </header>

        <ol className={b.postList}>
          {blogs.map((blog) => (
            <li key={blog.id} className={b.postRow}>
              <div className={b.postMeta}>
                <time dateTime={blog.date}>{formatDate(blog.date)}</time>
                <span>{blog.readTime}</span>
              </div>
              <div>
                <h2 className={b.postTitle}>
                  <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h2>
                <p className={b.postExcerpt}>{blog.excerpt}</p>
                <ul className={b.tags} aria-label="Tags">
                  {blog.tags.map((tag) => (
                    <li key={tag} className={b.tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <Link href={`/blog/${blog.slug}`} className={`${h.pill} ${b.postCta}`} aria-label={`Read ${blog.title}`}>
                Read
              </Link>
            </li>
          ))}
        </ol>

        <Footer />
      </div>
    </div>
  );
}
