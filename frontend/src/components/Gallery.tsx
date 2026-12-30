import { Link } from "react-router";
import { photos } from "../data/gallery";
import { PhotoGrid } from "./PhotoGrid";

/** One large photo and five around it. The rest are on the gallery page. */
const homePhotos = photos.slice(0, 6);

export function Gallery() {
  return (
    <section className="section" id="gallery" aria-labelledby="gallery-title">
      <div className="section-head">
        <h2 id="gallery-title">Memories from our treks</h2>
        <p>High trails, old cities and quiet water, all on our routes.</p>
      </div>
      <PhotoGrid photos={homePhotos} />
      <Link className="button section-more" to="/gallery">
        View all photos
      </Link>
    </section>
  );
}
