import { CalendarDays, ChevronRight, Clock, UserRound } from "lucide-react";
import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router";
import type { ContactState } from "../components/Contact";
import { Contents } from "../components/Contents";
import { Header } from "../components/Header";
import { PostCard } from "../components/PostCard";
import { QuestionList } from "../components/QuestionList";
import { ShareButton } from "../components/ShareButton";
import { posts } from "../data/posts";
import { tours } from "../data/tours";
import { formatDate } from "../lib";
import { NotFoundPage } from "./NotFoundPage";

const RELATED_COUNT = 3;
const FAQ_ID = "common-questions";

const toId = (heading: string): string => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function BlogPage() {
  const { postId } = useParams();
  const post = posts.find(({ id }) => id === postId);

  useEffect(() => {
    if (post) document.title = `${post.title} | GoAway`;
  }, [post]);

  const contents = useMemo(
    () => [
      ...(post?.sections ?? []).map(({ heading }) => ({ id: toId(heading), title: heading })),
      { id: FAQ_ID, title: "Common questions" },
    ],
    [post],
  );

  if (!post) return <NotFoundPage />;

  const tour = tours.find(({ id }) => id === post.tourId);
  const related = posts.filter((other) => other !== post).slice(0, RELATED_COUNT);
  const enquiry: ContactState = { message: `I have just read “${post.title}” and would like to ask about ` };

  return (
    <>
      <div className="cover">
        <img className="cover-image" src={post.image} alt={post.imageAlt} />
        <Header />
        <div className="cover-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
                <ChevronRight aria-hidden />
              </li>
              <li>
                <Link to="/blogs">All blogs</Link>
              </li>
            </ol>
          </nav>
          <h1>{post.title}</h1>
        </div>
      </div>
      <main>
        <div className="article-layout">
          <div className="article-bar">
            <ul>
              <li>
                <UserRound aria-hidden /> {post.author.name}
              </li>
              <li>
                <CalendarDays aria-hidden /> Updated {formatDate(post.updated)}
              </li>
              <li>
                <Clock aria-hidden /> {post.minutes} min read
              </li>
            </ul>
            <ShareButton key={post.id} title={post.title} />
          </div>
          <Contents items={contents} />
          <article className="article">
            <p className="lead">{post.summary}</p>
            <dl className="glance">
              {post.facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {post.sections.map((section) => (
              <section key={section.heading} id={toId(section.heading)}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.image && <img src={section.image.src} alt={section.image.alt} loading="lazy" />}
              </section>
            ))}
            <section id={FAQ_ID}>
              <h2>Common questions</h2>
              <QuestionList questions={post.faqs} />
            </section>
            <div className="author">
              <span>
                <UserRound aria-hidden />
              </span>
              <div>
                <h2>{post.author.name}</h2>
                <p>{post.author.bio}</p>
              </div>
            </div>
            <div className="article-cta">
              <h2>Planning a trip like this?</h2>
              <p>Ask us anything about routes, dates or what to bring.</p>
              <div>
                <Link className="button" to="/contact" state={enquiry}>
                  Ask a question
                </Link>
                {tour && <Link to={`/tours/${tour.id}`}>See the {tour.name}</Link>}
              </div>
            </div>
          </article>
        </div>
        <section className="section related" aria-labelledby="related-title">
          <div className="section-head">
            <h2 id="related-title">Keep reading</h2>
          </div>
          <ul className="posts posts-all">
            {related.map((other) => (
              <PostCard key={other.id} post={other} />
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
