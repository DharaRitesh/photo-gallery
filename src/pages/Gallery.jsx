import { useState } from "react";
import PhotoCard from "../components/PhotoCard";

const categories = ["All", "Animals", "Nature", "City"];

function Gallery({ photos, onDelete }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const visible = photos.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h1 className="center">Gallery</h1>

      <input
        className="search"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filters">
        {categories.map((c) => (
          <button key={c} className={c === category ? "active" : ""} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {visible.map((p) => (
          <PhotoCard key={p.id} photo={p} onView={setSelected} onDelete={onDelete} />
        ))}
      </div>
      {visible.length === 0 && <p className="center">No photos found.</p>}

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <img src={selected.src} alt={selected.title} />
          <p>{selected.title} (click anywhere to close)</p>
        </div>
      )}
    </section>
  );
}

export default Gallery;
