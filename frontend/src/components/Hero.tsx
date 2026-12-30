import { Header } from "./Header";
import { HeroVideo } from "./HeroVideo";
import { SearchBar, type SearchBarProps } from "./SearchBar";

export function Hero(props: SearchBarProps) {
  return (
    <div className="hero" id="top">
      <HeroVideo />
      <Header />
      <div className="hero-copy">
        <h1>Find your next unforgettable trip</h1>
        <p>Himalayan treks, ancient cities and jungle safaris, all across Nepal.</p>
        <SearchBar {...props} />
      </div>
    </div>
  );
}
