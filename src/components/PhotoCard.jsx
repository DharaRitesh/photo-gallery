function PhotoCard({ photo, onView, onDelete }) {
  return (
    <div className="card">
      <img src={photo.src} alt={photo.title} onClick={() => onView(photo)} />
      <div className="card-info">
        <div>
          <h4>{photo.title}</h4>
          <small>{photo.category}</small>
        </div>
        <button className="delete" onClick={() => onDelete(photo.id)}>Delete</button>
      </div>
    </div>
  );
}

export default PhotoCard;
