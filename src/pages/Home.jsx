import { Link } from "react-router-dom";
import ImageHolder from "../components/ImageHolder";

function Home() {
  return (
    <section className="center">
      <h1>Welcome to Photo Gallery</h1>
      <p>View, search and manage your favourite photos.</p>
      <ImageHolder src="/images/horse.jpg" title="Horse Image" />
      <Link to="/gallery" className="btn">Explore Gallery</Link>
    </section>
  );
}

export default Home;
