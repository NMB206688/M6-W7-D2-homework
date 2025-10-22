import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import TVAppsCard from "./pages/TVAppsCard";

export default function App() {
  return (
    <div className="shell">
      <header className="topbar">
        <h1 className="brand">Router Params Demo</h1>
        <nav className="nav">
          <Link to="/">Home</Link>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<TVAppsCard />} />
          <Route path="/apps/:slug" element={<TVAppsCard />} />
          <Route path="*" element={<p>Not Found</p>} />
        </Routes>
      </main>
    </div>
  );
}
