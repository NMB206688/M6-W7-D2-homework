import { Link } from "react-router-dom";
import { APPS } from "../data/apps";

export default function Home() {
  return (
    <section>
      <h2 className="title">Choose an App</h2>
      <p className="muted">Click a name to view it via a route parameter.</p>

      <ul className="list">
        {APPS.map((name) => (
          <li key={name}>
            {/* Use encodeURIComponent so names with spaces work */}
            <Link to={`/apps/${encodeURIComponent(name)}`}>{name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
