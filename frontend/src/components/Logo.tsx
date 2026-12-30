import { Link } from "react-router";

export function Logo() {
  return (
    <Link className="logo" to="/" aria-label="GoAway home">
      <strong>Go</strong>
      <span>Away</span>
    </Link>
  );
}
