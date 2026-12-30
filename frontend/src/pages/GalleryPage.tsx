import { useEffect } from "react";
import { Header } from "../components/Header";
import { PhotoGrid } from "../components/PhotoGrid";
import { photos } from "../data/gallery";

export function GalleryPage() {
  useEffect(() => {
    document.title = "Gallery | GoAway";
  }, []);

  return (
    <>
      <div className="cover cover-short">
        <img className="cover-image" src="/images/phewa-lake-wide.jpg" alt="" />
        <Header />
        <div className="cover-copy">
          <h1>Gallery</h1>
          <p>High trails, old cities and quiet water, all on our routes.</p>
        </div>
      </div>
      <main className="section">
        <PhotoGrid photos={photos} />
      </main>
    </>
  );
}
