import { getAllBlogs } from "./blog/data/blogMetadata";
import HomePage from "./portfolio/home/HomePage";

export default function Page() {
  // Runs on the server, so the post bodies stay out of the homepage bundle.
  const posts = getAllBlogs()
    .slice(0, 3)
    .map(({ slug, title, excerpt, readTime, date }) => ({
      slug,
      title,
      excerpt,
      readTime,
      date: new Date(date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
    }));

  return <HomePage posts={posts} />;
}
