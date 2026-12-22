import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddPhoto({ onAdd }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Animals");
  const [src, setSrc] = useState("");
  const navigate = useNavigate();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) setSrc(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !src) {
      alert("Please enter a title and choose an image.");
      return;
    }
    onAdd({ id: Date.now(), title: title.trim(), category, src });
    navigate("/gallery");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h1>Add Photo</h1>
      <input placeholder="Photo title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Animals</option>
        <option>Nature</option>
        <option>City</option>
      </select>
      <input type="file" accept="image/*" onChange={handleFile} />
      {src && <img src={src} alt="Preview" />}
      <button className="btn" type="submit">Add to Gallery</button>
    </form>
  );
}

export default AddPhoto;
