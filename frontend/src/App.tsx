import { useState } from "react";
import { Route, Routes } from "react-router";
import { Footer } from "./components/Footer";
import { ScrollManager } from "./components/ScrollManager";
import { emptySearch } from "./lib";
import { AboutPage } from "./pages/AboutPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogsPage } from "./pages/BlogsPage";
import { ContactPage } from "./pages/ContactPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { TourPage } from "./pages/TourPage";
import { ToursPage } from "./pages/ToursPage";
import type { TripSearch } from "./types";

export function App() {
  // Kept above the routes so dates and group size carry over between pages.
  const [draft, setDraft] = useState<TripSearch>(emptySearch);

  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage search={draft} onChange={setDraft} />} />
        <Route path="/tours" element={<ToursPage search={draft} onChange={setDraft} />} />
        <Route path="/tours/:tourId" element={<TourPage search={draft} onChange={setDraft} />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:postId" element={<BlogPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}
