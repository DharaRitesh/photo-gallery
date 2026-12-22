import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import AddPhoto from "./pages/AddPhoto";
import defaultPhotos from "./data";

function App() {
  const [photos, setPhotos] = useState(defaultPhotos);

  const addPhoto = (photo) => setPhotos([photo, ...photos]);
  const deletePhoto = (id) => setPhotos(photos.filter((p) => p.id !== id));

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery photos={photos} onDelete={deletePhoto} />} />
          <Route path="/add" element={<AddPhoto onAdd={addPhoto} />} />
        </Routes>
      </main>
      <footer>Photo Gallery Application</footer>
    </>
  );
}

export default App;
