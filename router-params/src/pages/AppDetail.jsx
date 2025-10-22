import { useParams, Link } from "react-router-dom";
import TVGrid from "../components/TVGrid";
import { getAppBySlug } from "../data/apps";

/**
 * Same card layout, plus the "You Selected: ..." line underneath.
 * Highlights the selected logo. Graceful message if slug unknown.
 */
export default function AppDetail() {
  const { slug = "" } = useParams();
  const app = getAppBySlug(slug);

  return (
    <section className="card darkCard">
      <h2 className="sectionTitle">TV APPS</h2>
      <TVGrid selectedSlug={slug} />

      {app ? (
        <p className="selection">
          You Selected: <strong>{app.name}</strong>
        </p>
      ) : (
        <div className="unknown">
          Unknown app. <Link to="/">Go back to list</Link>
        </div>
      )}
    </section>
  );
}
