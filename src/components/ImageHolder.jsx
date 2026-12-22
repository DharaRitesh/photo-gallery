import "./ImageHolder.css";

function ImageHolder({ src, title }) {
  return (
    <div className="holder">
      <img src={src} alt={title} />
      <p>{title}</p>
    </div>
  );
}

export default ImageHolder;
