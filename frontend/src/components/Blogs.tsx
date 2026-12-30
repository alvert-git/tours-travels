import { Link } from "react-router";
import { posts } from "../data/posts";
import { PostCard } from "./PostCard";

/** One large post and two beside it. The rest are on the blog page. */
const HOME_LIMIT = 3;

export function Blogs() {
  return (
    <section className="section" id="blogs" aria-labelledby="blogs-title">
      <div className="section-head">
        <h2 id="blogs-title">From the blog</h2>
        <p>Practical tips and small stories to read before you pack.</p>
      </div>
      <ul className="posts">
        {posts.slice(0, HOME_LIMIT).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </ul>
      <Link className="button section-more" to="/blogs">
        View all blogs
      </Link>
    </section>
  );
}
