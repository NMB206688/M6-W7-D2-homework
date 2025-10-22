import { useParams } from "react-router-dom";
import TVGrid from "../components/TVGrid";
import { getAppBySlug } from "../data/apps";

/**
 * Single-card page:
 * - shows the logo row
 * - if a logo was clicked (URL has :slug), shows "You Selected: ..."
 * - selection text appears centered directly under the logos
 */
export default function TVAppsCard() {
  const { slug = "" } = useParams();
  const app = getAppBySlug(slug);

  return (
    <section className="card">
      <h2 className="sectionTitle">TV APPS</h2>
      <TVGrid selectedSlug={slug} />
      {app ? (
        <p className="selection">
          You Selected: <strong>{app.name}</strong>
        </p>
      ) : null}
    </section>
  );
}
