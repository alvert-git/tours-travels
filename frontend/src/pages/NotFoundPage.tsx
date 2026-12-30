import { useEffect } from "react";
import { Link } from "react-router";
import { Header } from "../components/Header";

export function NotFoundPage() {
  useEffect(() => {
    document.title = "Page not found | GoAway";
  }, []);

  return (
    <div className="cover not-found">
      <img className="cover-image" src="/images/ama-dablam.jpg" alt="" />
      <Header />
      <main className="cover-copy">
        <h1>This trail ends here</h1>
        <p>We could not find that page. It may have moved, or the address may have a typo.</p>
        <Link className="header-cta" to="/tours">
          See all tours
        </Link>
      </main>
    </div>
  );
}
