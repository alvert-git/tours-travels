import { Link } from "react-router";
import type { Post } from "../data/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <li className="post">
      <img src={post.image} alt={post.imageAlt} loading="lazy" />
      <div>
        <h3>
          <Link to={`/blogs/${post.id}`}>{post.title}</Link>
        </h3>
        <p>{post.summary}</p>
        <p className="post-meta">{post.minutes} min read</p>
      </div>
    </li>
  );
}
