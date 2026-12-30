import { useEffect } from "react";
import { Header } from "../components/Header";
import { PostCard } from "../components/PostCard";
import { posts } from "../data/posts";

export function BlogsPage() {
  useEffect(() => {
    document.title = "All blogs | GoAway";
  }, []);

  return (
    <>
      <div className="cover cover-short">
        <img className="cover-image" src="/images/prayer-wheels.jpg" alt="" />
        <Header />
        <div className="cover-copy">
          <h1>All blogs</h1>
          <p>Practical tips and small stories to read before you pack.</p>
        </div>
      </div>
      <main className="section">
        <ul className="posts posts-all">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </ul>
      </main>
    </>
  );
}
