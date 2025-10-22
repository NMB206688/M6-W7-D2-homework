import { Link } from "react-router-dom";
import { APPS } from "../data/apps";

/**
 * Horizontal row of TV app logos linking to /apps/:slug
 * If `selectedSlug` is provided, that tile is highlighted.
 */
export default function TVGrid({ selectedSlug = "" }) {
  return (
    <div className="grid">
      {APPS.map((app) => {
        const active = app.slug === selectedSlug;
        return (
          <Link
            key={app.slug}
            className={`logoBtn${active ? " active" : ""}`}
            aria-current={active ? "page" : undefined}
            to={`/apps/${app.slug}`}
            title={app.name}
          >
            <img className="logoImg" src={app.img} alt={app.name} />
          </Link>
        );
      })}
    </div>
  );
}
