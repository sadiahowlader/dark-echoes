import { useState } from "react";
import { episodeList } from "./data.js";
import "./index.css";

// Left: list of episodes
function EpisodeList({ episodes, selectedId, onSelect }) {
  return (
    <ul className="episode-list">
      {episodes.map((ep) => (
        <li key={ep.id}>
          <button
            className={`episode-item ${selectedId === ep.id ? "is-selected" : ""}`}
            onClick={() => onSelect(ep.id)}
          >
            <span className="episode-pill">Ep {ep.id}</span>
            {ep.title}
          </button>
        </li>
      ))}
    </ul>
  );
}

// Right: details or placeholder message
function EpisodeDetails({ episode }) {
  if (!episode) {
    return <p className="empty">Select an episode to see the details 👀</p>;
  }
  return (
    <div className="details">
      <h2>
        <span className="episode-pill">Ep {episode.id}</span> {episode.title}
      </h2>
      <p>{episode.description}</p>
    </div>
  );
}

export default function App() {
  // Import the array into state
  const [episodes] = useState(episodeList);

  // Keep track of selected episode
  const [selectedId, setSelectedId] = useState(null);

  // Find the selected episode
  const selectedEpisode = episodes.find((ep) => ep.id === selectedId) || null;

  return (
    <div className="app">
      <header>
        <h1>Dark Echoes</h1>
      </header>

      <main className="layout">
        <section>
          <h2>Episodes</h2>
          <EpisodeList
            episodes={episodes}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </section>

        <section>
          <h2>Details</h2>
          <EpisodeDetails episode={selectedEpisode} />
        </section>
      </main>
    </div>
  );
}

